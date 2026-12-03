// =========================================================
// Firebase 설정 파일 (firebase-config.js)
// 주의: 아래 빈칸("") 안에 본인의 Firebase 프로젝트 설정값을 넣으세요.
// =========================================================

const firebaseConfig = {
  apiKey: "AIzaSyCv_BQGEeWk2xg6vOGPx7VZktfZw8vpHSw",
  authDomain: "wordcloud-f8095.firebaseapp.com",
  databaseURL: "https://wordcloud-f8095-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "wordcloud-f8095",
  storageBucket: "wordcloud-f8095.firebasestorage.app",
  messagingSenderId: "221285522469",
  appId: "1:221285522469:web:6d164620847579dc3573cc"
};

// 1. 위 설정값으로 Firebase 앱을 초기화(시작)합니다.
firebase.initializeApp(firebaseConfig);

// 2. 실시간 데이터베이스(Realtime Database)를 사용할 수 있도록 db 변수에 담습니다.
// 다른 HTML 파일에서 이 db 변수를 바로 가져다 쓸 수 있습니다.
const db = firebase.database();