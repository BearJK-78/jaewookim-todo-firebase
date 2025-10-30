# 📝 Firebase 할일 관리 앱

Firebase Realtime Database를 활용한 실시간 할일 관리 애플리케이션입니다.

## ✨ 주요 기능

- ✅ 할일 추가
- ✏️ 할일 수정 (인라인 편집)
- 🗑️ 할일 삭제
- ☑️ 완료/미완료 상태 토글
- 🔍 필터링 (전체/진행중/완료)
- 📊 실시간 통계
- 🔄 Firebase 실시간 동기화

## 🚀 시작하기

### 1. Firebase 프로젝트 생성

1. [Firebase Console](https://console.firebase.google.com/)에 접속합니다.
2. "프로젝트 추가" 버튼을 클릭합니다.
3. 프로젝트 이름을 입력하고 생성합니다.

### 2. Realtime Database 설정

1. Firebase Console에서 좌측 메뉴의 "Realtime Database"를 클릭합니다.
2. "데이터베이스 만들기" 버튼을 클릭합니다.
3. 위치를 선택합니다 (예: asia-southeast1).
4. 보안 규칙을 "테스트 모드에서 시작"으로 선택합니다.
   - **주의**: 프로덕션 환경에서는 반드시 보안 규칙을 수정해야 합니다!

### 3. Firebase 설정 정보 가져오기

1. Firebase Console에서 프로젝트 설정(⚙️)으로 이동합니다.
2. "내 앱" 섹션에서 웹 앱을 추가합니다 (</> 아이콘).
3. 앱 닉네임을 입력하고 "앱 등록"을 클릭합니다.
4. Firebase SDK 구성 정보를 복사합니다.

### 4. 앱 설정

`app.js` 파일을 열어 Firebase 설정 정보를 수정합니다:

```javascript
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    databaseURL: "https://YOUR_PROJECT_ID-default-rtdb.firebaseio.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};
```

위의 값들을 Firebase Console에서 복사한 실제 값으로 교체하세요.

### 5. 앱 실행

1. `index.html` 파일을 웹 브라우저로 엽니다.
2. 또는 로컬 서버를 실행합니다:
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Node.js (http-server 설치 필요)
   npx http-server
   ```
3. 브라우저에서 `http://localhost:8000`으로 접속합니다.

## 📖 사용 방법

### 할일 추가
1. 상단 입력창에 할일을 입력합니다.
2. "추가" 버튼을 클릭하거나 Enter 키를 누릅니다.

### 할일 수정
1. 수정하고 싶은 할일의 "수정" 버튼을 클릭합니다.
2. 텍스트를 편집합니다.
3. "저장" 버튼을 클릭하거나 Enter 키를 누릅니다.
4. 취소하려면 "취소" 버튼을 클릭하거나 ESC 키를 누릅니다.

### 할일 삭제
1. 삭제하고 싶은 할일의 "삭제" 버튼을 클릭합니다.
2. 확인 대화상자에서 "확인"을 클릭합니다.

### 완료 상태 변경
- 할일 왼쪽의 체크박스를 클릭하여 완료/미완료 상태를 변경합니다.

### 필터링
- "전체", "진행중", "완료" 버튼을 클릭하여 할일을 필터링합니다.

## 🔒 보안 규칙 설정 (중요!)

테스트 후 반드시 Firebase Realtime Database 보안 규칙을 수정하세요:

```json
{
  "rules": {
    "todos": {
      ".read": true,
      ".write": true,
      "$todoId": {
        ".validate": "newData.hasChildren(['text', 'completed', 'createdAt'])",
        "text": {
          ".validate": "newData.isString() && newData.val().length > 0 && newData.val().length < 500"
        },
        "completed": {
          ".validate": "newData.isBoolean()"
        },
        "createdAt": {
          ".validate": "newData.isNumber()"
        }
      }
    }
  }
}
```

더 강력한 보안을 위해서는 Firebase Authentication을 추가하고 사용자별로 데이터를 격리하는 것을 권장합니다.

## 🛠️ 기술 스택

- HTML5
- CSS3 (반응형 디자인)
- Vanilla JavaScript (ES6+)
- Firebase Realtime Database

## 📱 반응형 디자인

모바일, 태블릿, 데스크톱 모든 화면 크기에서 최적화되어 작동합니다.

## 🎨 디자인 특징

- 모던하고 깔끔한 UI
- 부드러운 애니메이션
- 직관적인 사용자 경험
- 그라데이션 배경
- 커스텀 스크롤바

## 🐛 문제 해결

### Firebase 연결 오류
- `app.js`의 Firebase 설정이 올바른지 확인하세요.
- Firebase Console에서 Realtime Database가 활성화되어 있는지 확인하세요.
- 브라우저 콘솔에서 오류 메시지를 확인하세요.

### 데이터가 저장되지 않음
- Firebase Realtime Database 보안 규칙을 확인하세요.
- 인터넷 연결 상태를 확인하세요.

## 📄 라이선스

MIT License - 자유롭게 사용하세요!

## 🤝 기여

버그 리포트나 기능 제안은 언제든 환영합니다!

"# jaewookim-todo-firebase" 
