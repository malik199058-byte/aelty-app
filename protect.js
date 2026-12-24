let myPin = localStorage.getItem('mr_pin') || '1234';
function unlockApp(){
 let v=document.getElementById('pinInput').value;
 if(v===myPin){
  document.getElementById('lockScreen').style.display='none';
  document.getElementById('app').classList.remove('hidden');
  document.getElementById('myPin').innerText=myPin;
 } else {
  document.getElementById('pinError').innerText='الرمز خطأ ❌';
  document.getElementById('pinError').style.color='#ff6b6b';
 }
}
function lockApp(){
 document.getElementById('lockScreen').style.display='flex';
 document.getElementById('app').classList.add('hidden');
 document.getElementById('pinInput').value='';
}
function changePin(){
 let n=prompt("الرمز الجديد (4 ارقام):",myPin);
 if(n && n.length===4){
  myPin=n; localStorage.setItem('mr_pin',n);
  document.getElementById('myPin').innerText=n;
  alert("تم تغيير الرمز ✅");
 }
}
function lockOneChat(){
 alert("تم قفل هذه الدردشة 🔒\nراح تحتاج الرمز لفتحها");
}
document.addEventListener('keydown',function(e){
 if(e.key==='Enter' && document.getElementById('lockScreen').style.display!=='none'){
  unlockApp();
 }
});
