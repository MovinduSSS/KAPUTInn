const friends = [
 {name:"මනුලි",emoji:"👑",role:"THE BOSS ENERGY",tag:"අදහස අහලාම වැඩේ පටන් ගන්න",accent:"#ff648e",soft:"#ffe3ec",desc:"මනුලි කියන්නේ වෙනම ලෙවල් එකක ඉන්න චරිතයක්. අපි කරන හැම වැඩකටම එයාගෙ අදහස තියෙන්න ඕනි. නැත්තම් බැනුම් කෝටියයි. 🥺😂"},
 {name:"නෙතුෂි",emoji:"😂",role:"THE LAUGH MACHINE",tag:"හිනා නොවී ඉන්න බෑ",accent:"#ffb938",soft:"#fff1c9",desc:"නෙතුෂි කියන්නෙ මගුල් විසේ ගහල ඉන්න ට්‍රැක් පැනපු කෙල්ලෙක්. එයාගෙ වැඩේ ඉතිම් හැම වෙලේම හිනා වෙනවා. ඒ වුණාට අමතක නොවන චරිතයක්. 🥰🤣"},
 {name:"යශ්මික",emoji:"🧠",role:"THE THINKER",tag:"මොළේ full capacity",accent:"#7b70f5",soft:"#e9e6ff",desc:"යශ්මික කියන්නෙ මොළ ගෙනපු නැවක් වගේ. මනුලි වගේම අපි කරන හැම වැඩකටම එයාගෙ අදහස් තියෙන්න ඕනි. හැබැයි බයින්නෙ නෑ. 😊🚢"},
 {name:"ඔසදි",emoji:"🍕",role:"THE CHAOS FRIEND",tag:"ට්‍රැක් + food = ඔසදි",accent:"#40bda0",soft:"#dff8f0",desc:"ඔසදිට හොඳටම ට්‍රැක් 🤣🤯. එයා වගේම ට්‍රැක් පැනපු යාළුවො ටිකක් ඉන්නවා 🥴💃. ඒ වගේම කෑමවලට පෙරේතයි 🍔🍟🍕😂❤️❤️❤️."},
 {name:"ෂයිනි",emoji:"🐦",role:"THE KAPUTI",tag:"හැම වැඩකටම ඉස්සරහින්",accent:"#4ca7e8",soft:"#e0f3ff",desc:"ෂයිනි. ඔන්න හොදම චරිතෙට ආවා.මේ ඉන්නෙ අපෙ සෙට් එකේ කපුටි. කපුටිගෙ හොදම සීන් එක තමා කරන හැම වැඩකටම  පුක දෙන්න යනවා .හැබැයි ආතල් චරිතයක් . 🐦😂❤️"},
 {name:"එරංගි",emoji:"👖",role:"THE UNFORGETTABLE",tag:"කලිසම් දැක්කම මතක් වෙනවා",accent:"#b27bea",soft:"#f1e6ff",desc:" එරංගි .එරංගි කියන්නෙ අමතක කරන්න බැරි චරිතයක් .කලිසමක් දැක්ක ගමන් මතක්  වෙන්නේ එරංගිව එරංගිගෙ වැඩේ ඉතිම් කලිසම් අස්සට අත දාන අමුතු චරිතයක්.එරංගි ගොඩක් ම කැමති මලීෂා කියන නමට.👖🤭💜"}
 {
  name: "මොවිදු",
  emoji: "👤",
  role: "DATA NOT FOUND",
  tag: "PROFILE CORRUPTED",
  accent: "#ff4d6d",
  soft: "#2a1725",
  desc: "⚠️ Unable to load character information... Name: UNKNOWN | Details: CLASSIFIED | Status: 404 — Character Not Found. මේ චරිතය ගැන තොරතුරු ලබාගත නොහැක. 🤖"
}
];
const quotes=["අපේ සෙට් එකේ normal කෙනෙක් හොයන එක, Wi-Fi නැතුව YouTube බලනවා වගේ වැඩක්. 😂","අදත් plan එකක් තිබුණා... ඒත් අපි හම්බුණා. 💀","අපේ group chat එක කියන්නේ වෙනම විශ්වයක්. 🛸","අපිට solution ඕන නෑ. තව ප්‍රශ්න ටිකක් ඇති. 🤣","කවුරුත් serious වෙන්න එපා. මේක අපේ සෙට් එක. 🤪"];
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2300)}
function read(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
function write(key,val){try{localStorage.setItem(key,JSON.stringify(val))}catch{toast("Storage එක පිරී ඇත.")}}
function renderPeople(){$("#peopleGrid").innerHTML=friends.map(f=>`<article class="person-card" style="--accent:${f.accent};--soft:${f.soft}"><div class="person-head"><div class="avatar">${f.emoji}</div><div><h3>${f.name}</h3><span>${f.role}</span></div></div><p>${f.desc}</p><span class="person-tag">${f.tag}</span></article>`).join("")}
function navigate(){let id=location.hash.slice(1)||"home";if(!$("#"+id)||!$("#"+id).classList.contains("page"))id="home";$(".page")&&$$(".page").forEach(p=>p.classList.toggle("active-page",p.id===id));$$(".nav-link").forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+id));$("#mainNav").classList.remove("open");window.scrollTo({top:0,behavior:"smooth"})}
window.addEventListener("hashchange",navigate);$("#menuToggle").addEventListener("click",()=>$("#mainNav").classList.toggle("open"));
$("#newQuote").addEventListener("click",()=>{$("#quoteText").textContent=quotes[Math.floor(Math.random()*quotes.length)];$("#quoteBy").textContent="— RANDOM PISSU THOUGHT";});
$("#downloadMeme").addEventListener("click",()=>{const c=document.createElement("canvas"),x=c.getContext("2d"),size=900;c.width=c.height=size;let g=x.createLinearGradient(0,0,900,900);g.addColorStop(0,"#ffdc72");g.addColorStop(.55,"#ff8eaa");g.addColorStop(1,"#aa8aff");x.fillStyle=g;x.fillRect(0,0,size,size);x.strokeStyle="#211d35";x.lineWidth=18;x.strokeRect(9,9,882,882);x.textAlign="center";x.fillStyle="#211d35";x.font="900 58px sans-serif";x.lineWidth=5;x.strokeStyle="white";x.strokeText($("#topText").value,450,105,800);x.fillText($("#topText").value,450,105,800);x.font="250px sans-serif";x.fillText($("#memeEmoji").value,450,520);x.font="900 58px sans-serif";x.strokeText($("#bottomText").value,450,790,800);x.fillText($("#bottomText").value,450,790,800);x.font="bold 18px sans-serif";x.fillText("TRACK PANAPU UN",780,870);let a=document.createElement("a");a.download="track-panapu-un-meme.png";a.href=c.toDataURL("image/png");a.click();toast("Meme downloaded! 😂")});
["topText","bottomText","memeEmoji"].forEach(id=>$("#"+id).addEventListener("input",updateMeme));function updateMeme(){$("#memeTop").textContent=$("#topText").value||" ";$("#memeBottom").textContent=$("#bottomText").value||" ";$(".meme-face").textContent=$("#memeEmoji").value;}updateMeme();
// Pissu Parliament votes are stored only in this browser.
const pollNames=friends.map(f=>f.name);let poll=read("tpu_poll",{votes:{},selected:""});function renderPoll(){$("#pollOptions").innerHTML=pollNames.map(n=>`<label class="poll-option"><input type="radio" name="poll" value="${n}" ${poll.selected===n?"checked":""}> ${n}</label>`).join("");let total=Object.values(poll.votes).reduce((a,b)=>a+b,0);$("#pollResults").innerHTML=total?`<b style="font-size:11px">Local results · ${total} vote(s)</b>`+pollNames.map(n=>{let v=poll.votes[n]||0,p=Math.round(v/total*100);return `<div class="result-row">${n} · ${p}% (${v})<div class="result-bar"><span style="width:${p}%"></span></div></div>`}).join(""):"<p class='tiny-note'>තාම votes නෑ.</p>";}
$("#voteBtn").addEventListener("click",()=>{let chosen=$('input[name="poll"]:checked');if(!chosen)return toast("කෙනෙක් තෝරන්න!");if(poll.selected)poll.votes[poll.selected]=Math.max(0,(poll.votes[poll.selected]||0)-1);poll.selected=chosen.value;poll.votes[chosen.value]=(poll.votes[chosen.value]||0)+1;write("tpu_poll",poll);renderPoll();toast("Vote saved in this browser! 🗳️")});
$("#resetPoll").addEventListener("click",()=>{poll={votes:{},selected:""};write("tpu_poll",poll);renderPoll();toast("Local poll reset.")});renderPoll();
renderPeople();navigate();
