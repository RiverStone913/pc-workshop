// 질의응답 설정
// FORM_URL  : 구글 설문 '보내기' 링크 (…/viewform)
// SCRIPT_URL: Apps Script 웹 앱 주소 (…/exec) — 넣으면 목록이 몇 초 안에 새로 고쳐지고 AI 답변도 보여요
// CSV_URL   : SCRIPT_URL이 없을 때만 쓰는 '웹에 게시' CSV 주소
window.QNA = {
  FORM_URL: 'https://docs.google.com/forms/d/e/1FAIpQLScCox8hr7KyDKA2GoIEam-X3AYiIofCXhbthoTKujKEDpg_Fg/viewform',
  SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbwIJFKMxUDmIn4SRInUU6y6S7xUmELDw7q9tkoVfduqVm45LL9Pc2PfJ7BEQLvQYQMg/exec',
  CSV_URL: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vROJwXZJ4mE1lIFx9Wi33Tt5y2YZpVJuHg6lZwaY6ldMTDghx567aaD4eQQShhPHqozH4s1c8pNkIRT/pub?gid=1931848884&single=true&output=csv'
};
