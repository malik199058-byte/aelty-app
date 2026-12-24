let chats = JSON.parse(localStorage.getItem('mr_chats')||'null') || [
 {id:1,name:"ملك",last:"وينك؟",msgs:[{t:"هلا ملك",me:false},{t:"وينك؟",me:false}]},
 {id:2,name:"رضاب",last:"تمام حبيبي",msgs:[{t:"هلا رضاب",me:true},{t:"تمام حبيبي",me:false}]},
 {id:3,name:"مجموعة العائلة",last:"هلا بالجميع",msgs:[{t:"هلا بالجميع",me:false}]}
];
let currentChat = null;
function save(){localStorage.setItem('mr_chats',JSON.stringify(chats))}
function showPage(p){
 document.querySelectorAll('.page').forEach(e=>e.classList.remove('active'));
 document.querySelectorAll('.tabs button').forEach(e=>e.classList.remove('active'));
 let page=document.getElementById('page-'+p);
 if(page) page.classList.add('active');
 let tab=document.getElementById('tab-'+p);
 if(tab) tab.classList.add('active');
 if(p==='chats') renderChats();
 if(p==='groups') renderGroups();
 if(p==='calls' && typeof renderCalls==='function') renderCalls();
 if(p==='status' && typeof renderStatus==='function') renderStatus();
}
function renderChats(){
 let el=document.getElementById('chatList'); if(!el) return;
 el.innerHTML=chats.map(c=>`<div class="chat-item" onclick="openChat(${c.id})"><div class="avatar">${c.name[0]}</div><div style="flex:1"><b>${c.name}</b><br><small>${c.last}</small></div><small>✓✓</small></div>`).join('');
}
function openChat(id){
 currentChat=chats.find(c=>c.id===id);
 document.getElementById('chatName').innerText=currentChat.name;
 document.getElementById('chatAvatar').innerText=currentChat.name[0];
 showPage('chat'); renderMsgs();
}
function renderMsgs(){
 let el=document.getElementById('messages'); if(!el||!currentChat) return;
 el.innerHTML=currentChat.msgs.map(m=>`<div class="msg ${m.me?'me':''}">${m.t}</div>`).join('');
 el.scrollTop=el.scrollHeight;
}
function sendMsg(){
 let inp=document.getElementById('msgInput'); if(!inp.value.trim()||!currentChat) return;
 currentChat.msgs.push({t:inp.value,me:true});
 currentChat.last=inp.value; inp.value=''; save(); renderMsgs(); renderChats();
 setTimeout(()=>{ if(currentChat){ currentChat.msgs.push({t:"تمام وصلت ❤️",me:false}); currentChat.last="تمام وصلت ❤️"; save(); renderMsgs(); renderChats(); } },1200);
}
function newChat(){
 let n=prompt("اسم الشخص الجديد:"); if(!n) return;
 let id=Date.now(); chats.unshift({id:id,name:n,last:"هلا",msgs:[{t:"هلا",me:false}]}); save(); renderChats(); openChat(id);
}
function newGroup(){
 let n=prompt("اسم المجموعة:"); if(!n) return;
 let id=Date.now(); chats.unshift({id:id,name:"👥 "+n,last:"تم انشاء المجموعة",msgs:[{t:"تم انشاء المجموعة",me:false}]}); save(); renderGroups();
}
function renderGroups(){
 let el=document.getElementById('groupList'); if(!el) return;
 let g=chats.filter(c=>c.name.includes("👥")||c.name.includes("مجموعة"));
 el.innerHTML=g.length?g.map(c=>`<div class="chat-item" onclick="openChat(${c.id})"><div class="avatar">👥</div><div style="flex:1"><b>${c.name}</b><br><small>${c.last}</small></div></div>`).join(''):"<p>لا توجد مجموعات بعد</p>";
}
function changeName(){
 let n=prompt("اسمك الجديد:",document.getElementById('myName').innerText); if(n) document.getElementById('myName').innerText=n;
}
function searchChats(){
 let q=document.getElementById('searchInput').value;
 let res=chats.filter(c=>c.name.includes(q));
 document.getElementById('searchResult').innerHTML=res.map(c=>`<div class="chat-item" onclick="openChat(${c.id});showPage('chats')"><div class="avatar">${c.name[0]}</div><b>${c.name}</b></div>`).join('');
}
function sendPhoto(e){
 let f=e.target.files[0]; if(!f) return;
 alert("تم ارسال الصورة ✅");
}
function addStatus(){
 let t=prompt("اكتب حالتك:"); if(t&&typeof addNewStatus==='function') addNewStatus(t);
}
renderChats();
