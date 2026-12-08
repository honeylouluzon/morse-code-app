const MORSE={A:".-",B:"-...",C:"-.-.",D:"-..",E:".",F:"..-.",G:"--.",H:"....",I:"..",J:".---",K:"-.-",L:".-..",M:"--",N:"-.",O:"---",P:".--.",Q:"--.-",R:".-.",S:"...",T:"-",U:"..-",V:"...-",W:".--",X:"-..-",Y:"-.--",Z:"--..",0:"-----",1:".----",2:"..---",3:"...--",4:"....-",5:".....",6:"-....",7:"--...",8:"---..",9:"----.",".":".-.-.-",",":"--..--","?":"..--..","'":".----.","!":"-.-.--","/":"-..-.","(":"-.--.",")":"-.--.-","&":".-...",":":"---...",";":"-.-.-.","=":"-...-","+":".-.-.","-":"-....-","_":"..--.-",'"':".-..-.","$":"...-..-","@":".--.-."};
const REVERSE=Object.fromEntries(Object.entries(MORSE).map(([k,v])=>[v,k]));
const SIGNALS={SOS:"... --- ...",CQ:"-.-. --.-",AR:".-.-.",SK:"...-.-",KN:"-.--."};
const $=id=>document.getElementById(id);let challengeAnswer="SOS",tapLetters=[],tapCurrent="",decodeLetters=[],decodeCurrent="",audioContext;
function encode(s){return [...s.toUpperCase()].map(c=>c===" "?"/":MORSE[c]||"").filter(Boolean).join(" ")}
function decode(s){return s.trim().split(/\s*\/\s*|\s{3,}/).map(w=>w.trim().split(/\s+/).map(c=>REVERSE[c]||"�").join("")).join(" ").trim()}
function toast(s){const e=$("toast");e.textContent=s;e.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>e.classList.remove("show"),2200)}
function copyText(s){if(navigator.clipboard?.writeText)navigator.clipboard.writeText(s).then(()=>toast("Copied to clipboard")).catch(()=>toast("Copy unavailable"));else toast("Clipboard unavailable")}
function safe(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
document.querySelectorAll(".tab").forEach(b=>b.onclick=()=>{document.querySelectorAll(".tab,.page").forEach(x=>x.classList.remove("active"));b.classList.add("active");$(b.dataset.page).classList.add("active")});
function beep(ms){try{audioContext??=new(window.AudioContext||window.webkitAudioContext)();audioContext.resume();const o=audioContext.createOscillator(),g=audioContext.createGain();o.frequency.value=650;g.gain.setValueAtTime(.001,audioContext.currentTime);g.gain.exponentialRampToValueAtTime(.14,audioContext.currentTime+.01);g.gain.setValueAtTime(.14,audioContext.currentTime+ms/1000);g.gain.exponentialRampToValueAtTime(.001,audioContext.currentTime+ms/1000+.02);o.connect(g);g.connect(audioContext.destination);o.start();o.stop(audioContext.currentTime+ms/1000+.03)}catch{toast("Audio unavailable")}}
const wait=ms=>new Promise(r=>setTimeout(r,ms));
async function playCode(code){for(const c of code){if(c==="."){beep(90);await wait(190)}else if(c==="-"){beep(270);await wait(370)}else await wait(c==="/" ? 650:180)}}
async function flashCode(code){const el=$("flashOverlay");for(const c of code){if(c==="."||c==="-"){el.style.transition="none";el.style.opacity="1";await wait(c==="."?130:390);el.style.opacity="0";await wait(160)}else await wait(c==="/" ? 650:180)}}
$("encodeBtn").onclick=()=>$("morseOutput").textContent=encode($("plainText").value)||"—";
$("clearEncode").onclick=()=>{$("plainText").value="";$("morseOutput").textContent="—"};
$("copyMorse").onclick=()=>copyText($("morseOutput").textContent);
$("playEncoded").onclick=()=>playCode(encode($("plainText").value));
$("flashEncoded").onclick=()=>flashCode(encode($("plainText").value));
function bindPad(id,fn){const p=$(id);let started=false,long=false,timer;function down(e){e.preventDefault();started=true;long=false;p.classList.add("pressed");timer=setTimeout(()=>{if(started){long=true;fn("-")}},260)}function up(){if(!started)return;clearTimeout(timer);p.classList.remove("pressed");if(!long)fn(".");started=false}p.addEventListener("pointerdown",down);p.addEventListener("pointerup",up);p.addEventListener("pointerleave",up);p.addEventListener("pointercancel",up);p.addEventListener("keydown",e=>{if((e.key===" "||e.key==="Enter")&&!e.repeat){e.preventDefault();fn(".")}})}
function renderTap(){$("tapCode").textContent=[...tapLetters,tapCurrent].filter(Boolean).join(" / ")||"—";$("tapDecoded").textContent="Decoded text: "+[...tapLetters,tapCurrent].filter(Boolean).map(x=>REVERSE[x]||"�").join("")}
bindPad("tapPad",s=>{tapCurrent+=s;renderTap()});
$("finishLetter").onclick=()=>{if(tapCurrent)tapLetters.push(tapCurrent);tapCurrent="";renderTap()};
$("finishWord").onclick=()=>{if(tapCurrent)tapLetters.push(tapCurrent);tapCurrent="";tapLetters.push("/");renderTap()};
$("undoTap").onclick=()=>{if(tapCurrent)tapCurrent=tapCurrent.slice(0,-1);else tapLetters.pop();renderTap()};
$("resetTap").onclick=()=>{tapLetters=[];tapCurrent="";renderTap()};
function newChallenge(){challengeAnswer=($("challengeMode").value==="custom"?$("customChallenge").value:["HELLO","MORSE","SIGNAL","LEARN","WORLD","RADIO","SOS","GOOD JOB"][Math.floor(Math.random()*8)]).trim().toUpperCase().replace(/[^A-Z0-9 .,?!']/g,"");if(!challengeAnswer){toast("Enter a custom challenge");return}$("challengeMorse").textContent=encode(challengeAnswer);$("answerInput").value="";$("answerFeedback").className="feedback";$("answerFeedback").textContent="Decode the signal and enter your answer above.";$("challengeHint").classList.add("hidden")}
$("challengeMode").onchange=()=> $("customChallengeWrap").classList.toggle("hidden",$("challengeMode").value!=="custom");
$("newChallenge").onclick=newChallenge;
$("showHint").onclick=()=>{$("challengeHint").textContent="First letter: "+challengeAnswer[0]+" · "+challengeAnswer.length+" characters";$("challengeHint").classList.remove("hidden")};
$("playChallenge").onclick=()=>playCode(encode(challengeAnswer));
$("flashChallenge").onclick=()=>flashCode(encode(challengeAnswer));
$("checkAnswer").onclick=()=>{const ok=$("answerInput").value.trim().toUpperCase().replace(/\s+/g," ")===challengeAnswer.replace(/\s+/g," ");const f=$("answerFeedback");f.className="feedback "+(ok?"good":"bad");f.textContent=ok?"✓ Correct! Nicely decoded.":"Not quite—check the letters and spacing, then try again."};
$("revealAnswer").onclick=()=>{$("answerInput").value=challengeAnswer;$("answerFeedback").textContent="Answer revealed: "+challengeAnswer};
function renderDecodeTap(){$("decodeTapCode").textContent=[...decodeLetters,decodeCurrent].filter(Boolean).join(" / ")||"—";$("decodeTapText").textContent="Decoded text: "+decode([...decodeLetters,decodeCurrent].filter(Boolean).join(" "))||"—"}
bindPad("decodePad",s=>{decodeCurrent+=s;renderDecodeTap()});
$("decodeFinishLetter").onclick=()=>{if(decodeCurrent)decodeLetters.push(decodeCurrent);decodeCurrent="";renderDecodeTap()};
$("decodeUndo").onclick=()=>{if(decodeCurrent)decodeCurrent=decodeCurrent.slice(0,-1);else decodeLetters.pop();renderDecodeTap()};
$("decodeReset").onclick=()=>{decodeLetters=[];decodeCurrent="";renderDecodeTap()};
const REFERENCE=[...Object.entries(MORSE).map(([key,code])=>({key,code,type:/^[A-Z]$/.test(key)?"Letter":/^\d$/.test(key)?"Number":"Symbol"})),...Object.entries(SIGNALS).map(([key,code])=>({key,code,type:"Signal"}))];
function renderReference(){const q=$("referenceSearch").value.toLowerCase();$("referenceGrid").innerHTML=REFERENCE.filter(x=>(x.key+" "+x.code+" "+x.type).toLowerCase().includes(q)).map(x=>'<div class="code-card"><strong>'+safe(x.key)+'</strong><span>'+x.code+'</span><small>'+x.type+'</small></div>').join("")||'<p class="hint">No matching code found.</p>'}
$("referenceSearch").oninput=renderReference;
const STORE="morse-code-studio-custom-v1";
function getCustom(){try{return JSON.parse(localStorage.getItem(STORE)||"[]")}catch{return []}}
function saveCustom(items){localStorage.setItem(STORE,JSON.stringify(items));renderCustom()}
function renderCustom(){$("customList").innerHTML=getCustom().map((x,i)=>'<div class="custom-item"><div><strong>'+safe(x.word)+'</strong><code>'+x.code+'</code></div><div><button data-copy="'+i+'">Copy</button> <button data-edit="'+i+'">Edit</button> <button data-delete="'+i+'">×</button></div></div>').join("")||'<p class="hint">No custom signals saved yet.</p>'}
$("addCustom").onclick=()=>{const word=$("customWord").value.trim().toUpperCase(),code=encode(word);if(!code){toast("Enter a supported word or signal");return}saveCustom([...getCustom(),{word,code}]);$("customWord").value="";toast("Saved on this device")};
$("customList").onclick=e=>{const b=e.target.closest("button");if(!b)return;const items=getCustom(),i=Number(b.dataset.copy??b.dataset.edit??b.dataset.delete);if(b.dataset.copy!==undefined)copyText(items[i].code);if(b.dataset.edit!==undefined){const word=prompt("Edit custom word:",items[i].word);if(word&&encode(word)){items[i]={word:word.toUpperCase(),code:encode(word)};saveCustom(items)}}if(b.dataset.delete!==undefined){items.splice(i,1);saveCustom(items)}};
$("clearCustom").onclick=()=>{if(confirm("Clear all custom signals saved on this device?")){saveCustom([]);toast("Custom library cleared")}};
$("exportData").onclick=()=>{const blob=new Blob([JSON.stringify({format:"morse-code-studio-backup",version:1,items:getCustom()},null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="morse-code-backup.json";a.click();URL.revokeObjectURL(url)};
$("importData").onchange=async e=>{try{const data=JSON.parse(await e.target.files[0].text());if(!Array.isArray(data.items))throw Error();const valid=data.items.filter(x=>x&&typeof x.word==="string"&&encode(x.word)).map(x=>({word:x.word.toUpperCase(),code:encode(x.word)}));saveCustom([...getCustom(),...valid]);toast("Backup restored")}catch{toast("Invalid backup file")}e.target.value=""};
renderReference();renderCustom();$("morseOutput").textContent=encode($("plainText").value);newChallenge();