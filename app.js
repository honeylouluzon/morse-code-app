(function(){
"use strict";
document.addEventListener("DOMContentLoaded",function(){
const M={"0":"-----","1":".----","2":"..---","3":"...--","4":"....-","5":".....","6":"-....","7":"--...","8":"---..","9":"----.","A":".-","B":"-...","C":"-.-.","D":"-..","E":".","F":"..-.","G":"--.","H":"....","I":"..","J":".---","K":"-.-","L":".-..","M":"--","N":"-.","O":"---","P":".--.","Q":"--.-","R":".-.","S":"...","T":"-","U":"..-","V":"...-","W":".--","X":"-..-","Y":"-.--","Z":"--..",".":".-.-.-",",":"--..--","?":"..--..","'":".----.","!":"-.-.--","/":"-..-.","(":"-.--.",")":"-.--.-","&":".-...",":":"---...",";":"-.-.-.","=":"-...-","+":".-.-.","-":"-....-","_":"..--.-","\"":".-..-.","$":"...-..-","@":".--.-."},S={"SOS":"... --- ...","CQ":"-.-. --.-","AR":".-.-.","SK":"...-.-","KN":"-.--."},R={},$=id=>document.getElementById(id);
Object.keys(M).forEach(k=>R[M[k]]=k);
const STORE="morse-code-studio-custom-v1",BUILT=["HELLO","MORSE","SIGNAL","LEARN","WORLD","RADIO","SOS","GOOD JOB","NICE WORK","STAY CURIOUS","PRACTICE"];
let target="HELLO",challenge="SOS",taps=[],current="",dtaps=[],dcurrent="",audio=null;
function norm(s){return String(s||"").trim().toUpperCase().replace(/\s+/g," ")}
function enc(s){return Array.from(norm(s)).map(c=>c===" "?"/":M[c]||"").filter(Boolean).join(" ")}
function dec(s){return String(s||"").trim().split(/\s*\/\s*|\s{3,}/).map(w=>w.trim().split(/\s+/).filter(Boolean).map(c=>R[c]||"�").join("")).join(" ").trim()}
function notify(s){const e=$("toast");e.textContent=s;e.classList.add("show");clearTimeout(notify.timer);notify.timer=setTimeout(()=>e.classList.remove("show"),2200)}
function items(){try{const x=JSON.parse(localStorage.getItem(STORE)||"[]");return Array.isArray(x)?x.filter(y=>y&&typeof y.word==="string"):[]}catch(e){return []}}
function save(a){try{localStorage.setItem(STORE,JSON.stringify(a));drawCustom();notify("Saved on this device")}catch(e){notify("Browser storage is unavailable")}}
function random(){const a=Array.from(new Set(BUILT.concat(items().map(x=>norm(x.word)).filter(x=>enc(x)))));return a[Math.floor(Math.random()*a.length)]||"HELLO"}
function renderTaps(){const a=taps.concat(current).filter(Boolean);$("tapCode").textContent=a.join(" ")||"—";$("tapDecoded").textContent="Your decoded input: "+a.map(x=>R[x]|| (x==="/"?" ":"�")).join("")}
function renderDTaps(){const a=dtaps.concat(dcurrent).filter(Boolean);$("decodeTapCode").textContent=a.join(" ")||"—";$("decodeTapText").textContent="Decoded text: "+dec(a.join(" "))}
function bindPad(id,fn){const p=$(id);let down=false,long=false,timer;function start(e){e.preventDefault();if(down)return;down=true;long=false;p.classList.add("pressed");timer=setTimeout(()=>{if(down){long=true;fn("-")}},260)}function end(){if(!down)return;clearTimeout(timer);p.classList.remove("pressed");if(!long)fn(".");down=false}p.addEventListener("pointerdown",start);p.addEventListener("pointerup",end);p.addEventListener("pointercancel",end);p.addEventListener("pointerleave",end);p.addEventListener("keydown",e=>{if((e.key===" "||e.key==="Enter")&&!e.repeat){e.preventDefault();fn(".")}})}
function play(code){let i=0;function next(){if(i>=code.length)return;const c=code[i++];if(c==="."||c==="-"){try{const AC=window.AudioContext||window.webkitAudioContext;if(AC){audio=audio||new AC();audio.resume();const o=audio.createOscillator(),g=audio.createGain(),now=audio.currentTime,d=c==="."?.1:.3;o.frequency.value=650;g.gain.setValueAtTime(.001,now);g.gain.exponentialRampToValueAtTime(.13,now+.01);g.gain.setValueAtTime(.13,now+d);g.gain.exponentialRampToValueAtTime(.001,now+d+.02);o.connect(g);g.connect(audio.destination);o.start();o.stop(now+d+.03)}}catch(e){}setTimeout(next,c==="."?190:390)}else setTimeout(next,c==="/"?650:180)}next()}
function flash(code){let i=0,e=$("flashOverlay");function next(){if(i>=code.length)return;const c=code[i++];if(c==="."||c==="-"){e.style.opacity="1";setTimeout(()=>{e.style.opacity="0";setTimeout(next,160)},c==="."?130:390)}else setTimeout(next,c==="/"?650:180)}next()}
document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".tab,.page").forEach(x=>x.classList.remove("active"));b.classList.add("active");$(b.dataset.page).classList.add("active")}));
$("encodeMode").addEventListener("change",()=>$("encodeCustomWrap").classList.toggle("hidden",$("encodeMode").value!=="custom"));
function setTarget(v){target=norm(v);$("encodePrompt").textContent=target;taps=[];current="";renderTaps();$("encodeFeedback").className="feedback";$("encodeFeedback").textContent="Compose your answer, then check it—or reveal the Morse code.";$("encodeReveal").classList.add("hidden")}
$("newEncode").addEventListener("click",()=>{if($("encodeMode").value==="custom"){const v=norm($("encodeCustom").value);if(!v||!enc(v)){notify("Enter supported Morse characters");return}setTarget(v)}else setTarget(random())});
$("checkEncode").addEventListener("click",()=>{const ok=taps.concat(current).filter(Boolean).join(" ")===enc(target);$("encodeFeedback").className="feedback "+(ok?"good":"bad");$("encodeFeedback").textContent=ok?"✓ Correct! Your Morse code matches.":"Not quite. Check your dots, dashes, letter breaks, and word spaces."});
$("revealEncode").addEventListener("click",()=>{$("morseOutput").textContent=enc(target);$("encodeReveal").classList.remove("hidden");$("encodeFeedback").textContent="Here is the correct Morse code."});
$("copyMorse").addEventListener("click",()=>{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(enc(target)).then(()=>notify("Copied")).catch(()=>notify("Copy unavailable"));else notify("Copy unavailable")});
$("playEncoded").addEventListener("click",()=>play(enc(target)));$("flashEncoded").addEventListener("click",()=>flash(enc(target)));
bindPad("tapPad",s=>{current+=s;renderTaps()});
$("finishLetter").addEventListener("click",()=>{if(current)taps.push(current);current="";renderTaps()});
$("finishWord").addEventListener("click",()=>{if(current)taps.push(current);current="";if(taps[taps.length-1]!=="/")taps.push("/");renderTaps()});
$("undoTap").addEventListener("click",()=>{if(current)current=current.slice(0,-1);else taps.pop();renderTaps()});
$("resetTap").addEventListener("click",()=>{taps=[];current="";renderTaps()});
function newChallenge(){challenge=random();$("challengeMorse").textContent=enc(challenge);$("answerInput").value="";$("answerFeedback").className="feedback";$("answerFeedback").textContent="Decode the signal and enter your answer above.";$("challengeHint").classList.add("hidden");dtaps=[];dcurrent="";renderDTaps()}
$("newChallenge").addEventListener("click",newChallenge);
$("showHint").addEventListener("click",()=>{$("challengeHint").textContent="First letter: "+challenge[0]+" · "+challenge.length+" characters";$("challengeHint").classList.remove("hidden")});
$("playChallenge").addEventListener("click",()=>play(enc(challenge)));$("flashChallenge").addEventListener("click",()=>flash(enc(challenge)));
$("checkAnswer").addEventListener("click",()=>{const ok=norm($("answerInput").value)===challenge;$("answerFeedback").className="feedback "+(ok?"good":"bad");$("answerFeedback").textContent=ok?"✓ Correct! Nicely decoded.":"Not quite—try again."});
$("revealAnswer").addEventListener("click",()=>{$("answerInput").value=challenge;$("answerFeedback").textContent="Answer revealed: "+challenge});
bindPad("decodePad",s=>{dcurrent+=s;renderDTaps()});
$("decodeFinishLetter").addEventListener("click",()=>{if(dcurrent)dtaps.push(dcurrent);dcurrent="";renderDTaps()});
$("decodeUndo").addEventListener("click",()=>{if(dcurrent)dcurrent=dcurrent.slice(0,-1);else dtaps.pop();renderDTaps()});
$("decodeReset").addEventListener("click",()=>{dtaps=[];dcurrent="";renderDTaps()});
$("referenceSearch").addEventListener("input",()=>{const q=$("referenceSearch").value.toLowerCase();document.querySelectorAll("#referenceGrid .code-card").forEach(c=>c.style.display=c.dataset.search.toLowerCase().includes(q)?"":"none")});
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function drawCustom(){$("customList").innerHTML=items().map((x,i)=>'<div class="custom-item"><div><strong>'+esc(x.word)+'</strong><code>'+enc(x.word)+'</code></div><div><button data-copy="'+i+'">Copy</button> <button data-edit="'+i+'">Edit</button> <button data-delete="'+i+'">×</button></div></div>').join("")||'<p class="hint">No custom signals saved yet.</p>'}
$("addCustom").addEventListener("click",()=>{const word=norm($("customWord").value),code=enc(word);if(!word||!code){notify("Enter a supported word or signal");return}save(items().concat([{word:word,code:code}]));$("customWord").value=""});
$("customList").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const a=items(),i=Number(b.dataset.copy||b.dataset.edit||b.dataset.delete);if(b.hasAttribute("data-copy")){if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(a[i].code).then(()=>notify("Copied"));else notify("Copy unavailable")}if(b.hasAttribute("data-edit")){const v=prompt("Edit custom word:",a[i].word);if(v&&enc(v)){a[i]={word:norm(v),code:enc(v)};save(a)}}if(b.hasAttribute("data-delete")){a.splice(i,1);save(a)}});
$("clearCustom").addEventListener("click",()=>{if(confirm("Clear all custom signals saved on this device?"))save([])});
$("exportData").addEventListener("click",()=>{const blob=new Blob([JSON.stringify({format:"morse-code-studio-backup",version:1,items:items()},null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="morse-code-backup.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)});
$("importData").addEventListener("change",e=>{const f=e.target.files[0];if(!f)return;const reader=new FileReader();reader.onload=()=>{try{const d=JSON.parse(reader.result);if(!Array.isArray(d.items))throw Error();const restored=d.items.filter(x=>x&&typeof x.word==="string"&&enc(x.word)).map(x=>({word:norm(x.word),code:enc(x.word)}));save(items().concat(restored))}catch(err){notify("Invalid backup file")}e.target.value=""};reader.readAsText(f)});
drawCustom();setTarget("HELLO");newChallenge();
});
})();