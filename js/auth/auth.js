/* Auth - 과제용 예시: localStorage + sessionStorage */

const STORAGE_USERS = "myhome_users";
const STORAGE_SESSION = "myhome_session";

function loadUsers(){
  try{
    const raw = localStorage.getItem(STORAGE_USERS);
    return raw ? JSON.parse(raw) : [];
  }catch(e){ return []; }
}
function saveUsers(users){
  localStorage.setItem(STORAGE_USERS, JSON.stringify(users));
}
function setSession(userId){
  sessionStorage.setItem(STORAGE_SESSION, JSON.stringify({ userId, at: Date.now() }));
}
function getSession(){
  try{
    const raw = sessionStorage.getItem(STORAGE_SESSION);
    return raw ? JSON.parse(raw) : null;
  }catch(e){ return null; }
}
function clearSession(){
  sessionStorage.removeItem(STORAGE_SESSION);
}
function $(id){ return document.getElementById(id); }
function showMsg(msg){ const el = $("msg"); if(el) el.textContent = msg || ""; }

// ✅ 정규표현식(과제 요건용)
const idRegex = /^[A-Za-z0-9]{4,12}$/;                       // 4~12 영문/숫자
const pwRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,16}$/; // 8~16 영문+숫자
const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/; // 이메일

// 회원가입
function handleJoin(){
  const name = $("name").value.trim();
  const email = $("email").value.trim();
  const userId = $("userId").value.trim();
  const pw = $("pw").value;
  const pw2 = $("pw2").value;

  if(name.length < 2) return showMsg("이름은 2자 이상 입력해주세요.");
  if(!emailRegex.test(email)) return showMsg("이메일 형식이 올바르지 않습니다.");
  if(!idRegex.test(userId)) return showMsg("아이디는 4~12자 영문/숫자만 가능합니다.");
  if(!pwRegex.test(pw)) return showMsg("비밀번호는 8~16자이며 영문+숫자를 포함해야 합니다.");
  if(pw !== pw2) return showMsg("비밀번호 확인이 일치하지 않습니다.");

  const users = loadUsers();

  // 아이디 중복 체크
  if(users.some(u => u.userId.toLowerCase() === userId.toLowerCase())){
    return showMsg("이미 사용 중인 아이디입니다.");
  }
  // 이메일 중복 체크(선택이지만 넣어두면 깔끔)
  if(users.some(u => u.email.toLowerCase() === email.toLowerCase())){
    return showMsg("이미 가입된 이메일입니다.");
  }

  users.push({ name, email, userId, pw, createdAt: new Date().toISOString() });
  saveUsers(users);

  alert("회원가입 완료! 로그인 페이지로 이동합니다.");
  location.href = "/html/login/login.html";
}

// 로그인
function handleLogin(){
  const userId = $("userId").value.trim();
  const pw = $("pw").value;

  // ✅ 고정 관리자 계정: admin / 1234**
  if(userId === "admin" && pw === "1234**"){
    setSession("admin");
    alert("관리자 로그인 성공!");
    location.href = "/html/bagic/basic.html"; // ✅ 너 폴더 기준!
    return;
  }

  // 일반 계정은 정규식 검사
  if(!idRegex.test(userId)) return showMsg("아이디 형식 오류 (4~12자 영문/숫자).");
  if(!pwRegex.test(pw)) return showMsg("비밀번호 형식 오류 (8~16자, 영문+숫자).");

  const users = loadUsers();
  const user = users.find(u => u.userId.toLowerCase() === userId.toLowerCase() && u.pw === pw);
  if(!user) return showMsg("아이디 또는 비밀번호가 일치하지 않습니다.");

  setSession(user.userId);
  alert("로그인 성공!");
  location.href = "/html/bagic/basic.html"; // ✅ 너 폴더 기준!
}

// (과제용) 찾기
function handleFind(){
  alert("과제용 예시 기능입니다.\n아이디/비밀번호 찾기는 실제 연동 없이 안내만 제공합니다.");
}

// 로그인 필요 페이지 접근 제한
function requireLogin(){
  const s = getSession();
  if(!s || !s.userId){
    alert("로그인이 필요합니다.");
    location.href = "/html/login/login.html";
  }
}

// 로그아웃
function logout(){
  clearSession();
  alert("로그아웃 되었습니다.");
  location.href = "/html/login/login.html";
}
