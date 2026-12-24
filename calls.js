let statuses = JSON.parse(localStorage.getItem('mr_status')||'[]');
let callLogs = JSON.parse(localStorage.getItem('mr_calls')||'[]');
function saveStatus(){localStorage.setItem('mr_status',JSON.stringify(statuses))}
function saveCalls(){localStorage.setItem('mr_calls',JSON.stringify(callLogs))}
function addNewStatus(text){
 statuses.unshift({text:text,time:new Date().toLocaleTimeString('ar-IQ',{hour:'2-digit',minute:'2-digit'})});
 saveStatus(); renderStatus(); alert("تم نشر الحالة ✅");
}
function renderStatus(){
 let el=document.getElementById('statusList'); if(!el) return;
 if(!statuses.length){el.innerHTML="<p>لا توجد حالات بعد</p>"; return;}
 el.innerHTML=statuses.map(s=>`<div class="chat-item"><div class="avatar">💬</div><div style="flex:1"><b>حالتي</b><br><small>${s.text}</small></div><small>${s.time}</small></div>`).join('');
}
function makeCall(){
 let name = currentChat ? currentChat.name : prompt("اسم الشخص للمكالمة:");
 if(!name) return;
 callLogs.unshift({name:name,type:"📞 صوتية",time:new Date().toLocaleTimeString('ar-IQ',{hour:'2-digit',minute:'2-digit'})});
 saveCalls(); renderCalls();
 alert("جاري الاتصال بـ "+name+" 📞");
}
function makeVideoCall(){
 let name = currentChat ? currentChat.name : "ملك";
 callLogs.unshift({name:name,type:"📹 فيديو",time:new Date().toLocaleTimeString('ar-IQ',{hour:'2-digit',minute:'2-digit'})});
 saveCalls(); renderCalls();
 alert("جاري مكالمة فيديو مع "+name+" 📹");
}
function renderCalls(){
 let el=document.getElementById('callList'); if(!el) return;
 if(!callLogs.length){el.innerHTML="<p>لا توجد مكالمات بعد</p>"; return;}
 el.innerHTML=callLogs.map(c=>`<div class="chat-item"><div class="avatar">📞</div><div style="flex:1"><b>${c.name}</b><br><small>${c.type}</small></div><small>${c.time}</small></div>`).join('');
}
renderStatus(); renderCalls();
