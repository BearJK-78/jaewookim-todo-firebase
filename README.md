# 할일 관리 앱 (Firebase 연동)

Firebase Firestore를 사용하는 실시간 할일 관리 웹 애플리케이션입니다.

## 🚀 주요 기능

### ✅ **할일 추가**
- 입력창에 할일 입력 후 "추가" 버튼 클릭 또는 Enter 키

### ✏️ **할일 수정**
- 각 할일의 "수정" 버튼을 클릭
- 텍스트 수정 후 "저장" 버튼 클릭 또는 Enter 키
- "취소" 버튼 또는 ESC 키로 취소 가능

### 🗑️ **할일 삭제**
- 각 할일의 "삭제" 버튼 클릭
- 완료된 할일만 모두 삭제하는 "완료된 할일 삭제" 버튼

### ✔️ **완료 토글**
- 체크박스를 클릭해서 완료/미완료 상태 전환

### 🔍 **필터링**
- 전체 / 진행중 / 완료 필터로 할일 분류 조회

### 🔥 **Firebase 실시간 동기화**
- Firebase Firestore를 사용해 데이터 저장
- 실시간으로 여러 기기에서 동기화
- 오프라인에서도 작동 (Firebase의 오프라인 지속성)

### 📊 **통계**
- 전체, 진행중, 완료된 할일 개수 실시간 표시

## 🎨 디자인 특징
- 모던하고 세련된 그라디언트 배경
- 부드러운 애니메이션 효과
- 반응형 디자인 (모바일 지원)
- 직관적인 사용자 인터페이스

## 📁 파일 구조

```
todo-firebase/
├── index.html      # 메인 HTML 파일
├── styles.css      # 스타일시트
├── script.js       # JavaScript (Firebase 연동 포함)
└── README.md       # 프로젝트 설명
```

## 🔧 사용 방법

1. 웹 서버에서 실행 (로컬에서는 Live Server 등 사용)
2. 브라우저에서 `index.html` 열기
3. Firebase 프로젝트와 자동 연동

## 🔐 Firebase 설정

이 프로젝트는 이미 Firebase가 설정되어 있습니다:
- Project: jaewoo-todo-backend
- Database: Firestore
- Collection: todos

## 💻 기술 스택

- **HTML5** - 마크업
- **CSS3** - 스타일링 (Flexbox, Animations)
- **JavaScript (ES6+)** - 로직
- **Firebase 12.4.0** - 백엔드 및 데이터베이스
  - Firebase App
  - Firebase Firestore

## 🌐 브라우저 지원

- Chrome (권장)
- Firefox
- Safari
- Edge

## 📝 라이선스

MIT License

