// Firebase 설정
const firebaseConfig = {
    apiKey: "AIzaSyBoBvppLIs-cs2paV4AuWSiX2SbK5Upp4E",
    authDomain: "jaewoo-todo-backend.firebaseapp.com",
    databaseURL: "https://jaewoo-todo-backend-default-rtdb.firebaseio.com",
    projectId: "jaewoo-todo-backend",
    storageBucket: "jaewoo-todo-backend.firebasestorage.app",
    messagingSenderId: "517051284009",
    appId: "1:517051284009:web:86dff4551b10fbe254fa38",
    measurementId: "G-F8JCTTWNPS"
};

// Firebase 초기화
let db;
let todosRef;

try {
    firebase.initializeApp(firebaseConfig);
    db = firebase.database();
    todosRef = db.ref('todos');
    console.log('Firebase 연결 성공');
} catch (error) {
    console.error('Firebase 초기화 오류:', error);
    showError();
}

// DOM 요소
const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');
const filterBtns = document.querySelectorAll('.filter-btn');
const loading = document.getElementById('loading');
const errorDiv = document.getElementById('error');
const totalCount = document.getElementById('totalCount');
const activeCount = document.getElementById('activeCount');
const completedCount = document.getElementById('completedCount');

// 상태 관리
let currentFilter = 'all';
let todos = {};

// 초기화
function init() {
    // Firebase 데이터 실시간 리스닝
    todosRef.on('value', (snapshot) => {
        hideLoading();
        todos = snapshot.val() || {};
        renderTodos();
        updateStats();
    }, (error) => {
        console.error('데이터 로드 오류:', error);
        hideLoading();
        showError();
    });

    // 이벤트 리스너
    addBtn.addEventListener('click', addTodo);
    todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTodo();
        }
    });

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            renderTodos();
        });
    });
}

// 할일 추가
function addTodo() {
    const text = todoInput.value.trim();
    
    if (text === '') {
        alert('할일을 입력해주세요!');
        return;
    }

    const newTodo = {
        text: text,
        completed: false,
        createdAt: Date.now()
    };

    // Firebase에 새 할일 추가
    const newTodoRef = todosRef.push();
    newTodoRef.set(newTodo)
        .then(() => {
            console.log('할일 추가 성공');
            todoInput.value = '';
            todoInput.focus();
        })
        .catch((error) => {
            console.error('할일 추가 오류:', error);
            alert('할일 추가에 실패했습니다.');
        });
}

// 할일 수정
function editTodo(id, currentText) {
    const todoItem = document.querySelector(`[data-id="${id}"]`);
    const todoText = todoItem.querySelector('.todo-text');
    const editInput = todoItem.querySelector('.edit-input');
    const editBtn = todoItem.querySelector('.btn-edit');
    const deleteBtn = todoItem.querySelector('.btn-delete');
    const saveBtn = todoItem.querySelector('.btn-save');
    const cancelBtn = todoItem.querySelector('.btn-cancel');

    // 편집 모드로 전환
    todoText.classList.add('editing');
    editInput.classList.add('active');
    editInput.value = currentText;
    editInput.style.display = 'block';
    
    editBtn.style.display = 'none';
    deleteBtn.style.display = 'none';
    saveBtn.style.display = 'inline-block';
    cancelBtn.style.display = 'inline-block';

    editInput.focus();
    editInput.select();

    // 저장 함수
    const save = () => {
        const newText = editInput.value.trim();
        if (newText === '') {
            alert('할일을 입력해주세요!');
            return;
        }

        todosRef.child(id).update({ text: newText })
            .then(() => {
                console.log('할일 수정 성공');
            })
            .catch((error) => {
                console.error('할일 수정 오류:', error);
                alert('할일 수정에 실패했습니다.');
            });
    };

    // 취소 함수
    const cancel = () => {
        todoText.classList.remove('editing');
        editInput.classList.remove('active');
        editInput.style.display = 'none';
        
        editBtn.style.display = 'inline-block';
        deleteBtn.style.display = 'inline-block';
        saveBtn.style.display = 'none';
        cancelBtn.style.display = 'none';
    };

    // 이벤트 리스너 (중복 방지를 위해 기존 리스너 제거 후 추가)
    const newSaveBtn = saveBtn.cloneNode(true);
    const newCancelBtn = cancelBtn.cloneNode(true);
    saveBtn.parentNode.replaceChild(newSaveBtn, saveBtn);
    cancelBtn.parentNode.replaceChild(newCancelBtn, cancelBtn);

    newSaveBtn.addEventListener('click', save);
    newCancelBtn.addEventListener('click', cancel);

    // Enter 키로 저장
    editInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            save();
        }
    });

    // ESC 키로 취소
    editInput.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            cancel();
        }
    });
}

// 할일 삭제
function deleteTodo(id) {
    if (confirm('정말 삭제하시겠습니까?')) {
        todosRef.child(id).remove()
            .then(() => {
                console.log('할일 삭제 성공');
            })
            .catch((error) => {
                console.error('할일 삭제 오류:', error);
                alert('할일 삭제에 실패했습니다.');
            });
    }
}

// 완료 상태 토글
function toggleComplete(id, currentStatus) {
    todosRef.child(id).update({ completed: !currentStatus })
        .then(() => {
            console.log('완료 상태 변경 성공');
        })
        .catch((error) => {
            console.error('완료 상태 변경 오류:', error);
            alert('완료 상태 변경에 실패했습니다.');
        });
}

// 할일 목록 렌더링
function renderTodos() {
    todoList.innerHTML = '';

    const todoArray = Object.entries(todos)
        .map(([id, todo]) => ({ id, ...todo }))
        .sort((a, b) => b.createdAt - a.createdAt);

    const filteredTodos = todoArray.filter(todo => {
        if (currentFilter === 'all') return true;
        if (currentFilter === 'active') return !todo.completed;
        if (currentFilter === 'completed') return todo.completed;
    });

    if (filteredTodos.length === 0) {
        todoList.innerHTML = '<li style="text-align: center; padding: 40px; color: #999;">할일이 없습니다.</li>';
        return;
    }

    filteredTodos.forEach(todo => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        li.dataset.id = todo.id;

        li.innerHTML = `
            <input 
                type="checkbox" 
                class="checkbox" 
                ${todo.completed ? 'checked' : ''}
            >
            <span class="todo-text">${escapeHtml(todo.text)}</span>
            <input type="text" class="edit-input" value="${escapeHtml(todo.text)}">
            <div class="todo-actions">
                <button class="btn-edit">수정</button>
                <button class="btn-save">저장</button>
                <button class="btn-cancel">취소</button>
                <button class="btn-delete">삭제</button>
            </div>
        `;

        // 체크박스 이벤트
        const checkbox = li.querySelector('.checkbox');
        checkbox.addEventListener('change', () => {
            toggleComplete(todo.id, todo.completed);
        });

        // 수정 버튼 이벤트
        const editBtn = li.querySelector('.btn-edit');
        editBtn.addEventListener('click', () => {
            editTodo(todo.id, todo.text);
        });

        // 삭제 버튼 이벤트
        const deleteBtn = li.querySelector('.btn-delete');
        deleteBtn.addEventListener('click', () => {
            deleteTodo(todo.id);
        });

        todoList.appendChild(li);
    });
}

// 통계 업데이트
function updateStats() {
    const todoArray = Object.values(todos);
    const total = todoArray.length;
    const active = todoArray.filter(todo => !todo.completed).length;
    const completed = todoArray.filter(todo => todo.completed).length;

    totalCount.textContent = `전체: ${total}`;
    activeCount.textContent = `진행중: ${active}`;
    completedCount.textContent = `완료: ${completed}`;
}

// HTML 이스케이프 (XSS 방지)
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// 로딩 표시
function showLoading() {
    loading.style.display = 'block';
    todoList.style.display = 'none';
}

function hideLoading() {
    loading.style.display = 'none';
    todoList.style.display = 'block';
}

// 에러 표시
function showError() {
    errorDiv.style.display = 'block';
    loading.style.display = 'none';
}

// 앱 시작
showLoading();
init();

