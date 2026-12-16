(function(){
"use strict";
document.addEventListener("DOMContentLoaded",function(){
const M={"0":"-----","1":".----","2":"..---","3":"...--","4":"....-","5":".....","6":"-....","7":"--...","8":"---..","9":"----.","A":".-","B":"-...","C":"-.-.","D":"-..","E":".","F":"..-.","G":"--.","H":"....","I":"..","J":".---","K":"-.-","L":".-..","M":"--","N":"-.","O":"---","P":".--.","Q":"--.-","R":".-.","S":"...","T":"-","U":"..-","V":"...-","W":".--","X":"-..-","Y":"-.--","Z":"--..",".":".-.-.-",",":"--..--","?":"..--..","'":".----.","!":"-.-.--","/":"-..-.","(":"-.--.",")":"-.--.-","&":".-...",":":"---...",";":"-.-.-.","=":"-...-","+":".-.-.","-":"-....-","_":"..--.-","\"":".-..-.","$":"...-..-","@":".--.-."},S={"SOS":"... --- ...","CQ":"-.-. --.-","AR":".-.-.","SK":"...-.-","KN":"-.--."},R={},$=id=>document.getElementById(id);
Object.keys(M).forEach(k=>R[M[k]]=k);
const STORE="morse-code-studio-custom-v1",BUILT=["HELLO","MORSE","SIGNAL","LEARN","WORLD","RADIO","SOS","GOOD JOB","NICE WORK","STAY CURIOUS","PRACTICE"];
const MORSE_SETTINGS = {
  dotDuration: 200,       // milliseconds
  dashDuration: 600,      // milliseconds
  elementGap: 60,         // gap between dots/dashes
  letterGap: 400,         // gap between letters
  wordGap: 800,           // gap between words
  flashColor: "blue",
  frequency: 650,
  volume: 0.13

};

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
function play(code) {
  let i = 0;
  function next() {
    if (i >= code.length) return;
    const c = code[i++];
    if (c === "." || c === "-") {
      const duration = c === "."
        ? MORSE_SETTINGS.dotDuration
        : MORSE_SETTINGS.dashDuration;
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) {
          audio = audio || new AC();
          audio.resume();
          const o = audio.createOscillator();
          const g = audio.createGain();
          const now = audio.currentTime;
          const d = duration / 1000;
          o.frequency.value = MORSE_SETTINGS.frequency;
          g.gain.setValueAtTime(0.001, now);
          g.gain.exponentialRampToValueAtTime(
            MORSE_SETTINGS.volume, now + 0.01
          );
          g.gain.setValueAtTime(
            MORSE_SETTINGS.volume, now + d
          );
          g.gain.exponentialRampToValueAtTime(
            0.001, now + d + 0.02
          );
          o.connect(g);
          g.connect(audio.destination);
          o.start();
          o.stop(now + d + 0.03);
        }
      } catch (e) {}

      setTimeout(
        next,
        duration + MORSE_SETTINGS.elementGap
      );
    } else {
      setTimeout(
        next,
        c === "/" 
          ? MORSE_SETTINGS.wordGap
          : MORSE_SETTINGS.letterGap
      );
    }
  }
  next();
}

function flash(code) {
  let i = 0;
  const e = document.getElementById("flashOverlay");
  if (!e) return;
  // Apply selected flash color
  e.style.backgroundColor = MORSE_SETTINGS.flashColor;
  function next() {
    if (i >= code.length) {
      e.style.opacity = "0";
      return;
    }
    const c = code[i++];
    if (c === "." || c === "-") {
      const duration = c === "."
        ? MORSE_SETTINGS.dotDuration
        : MORSE_SETTINGS.dashDuration;
      e.style.opacity = "1";
      setTimeout(() => {
        e.style.opacity = "0";
        setTimeout(
          next,
          MORSE_SETTINGS.elementGap
        );
      }, duration);
    } else {
      setTimeout(
        next,
        c === "/"
          ? MORSE_SETTINGS.wordGap
          : MORSE_SETTINGS.letterGap
      );
    }
  }
  next();
}
document.querySelectorAll(".tab").forEach(b=>b.addEventListener("click",()=>{if(b.dataset.page!=="reference")stopReferencePlayback();document.querySelectorAll(".tab,.page").forEach(x=>x.classList.remove("active"));b.classList.add("active");$(b.dataset.page).classList.add("active")}));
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
let referenceMode="beep",referencePlayback={token:0,timer:null,card:null,oscillators:[]},referenceAudio=null;
function stopReferencePlayback(){
  referencePlayback.token++;
  if(referencePlayback.timer!==null)clearTimeout(referencePlayback.timer);
  referencePlayback.timer=null;
  referencePlayback.oscillators.forEach(o=>{try{o.stop()}catch(e){}});
  referencePlayback.oscillators=[];
  if(referencePlayback.card){
    referencePlayback.card.classList.remove("playing","signal-on");
    referencePlayback.card.setAttribute("aria-pressed","false");
  }
  referencePlayback.card=null;
}
function finishReferencePlayback(token){
  if(token!==referencePlayback.token)return;
  if(referencePlayback.card){
    referencePlayback.card.classList.remove("playing","signal-on");
    referencePlayback.card.setAttribute("aria-pressed","false");
  }
  referencePlayback.card=null;
  referencePlayback.timer=null;
  referencePlayback.oscillators=[];
}
function playReferenceCard(card){
  if(referencePlayback.card===card){stopReferencePlayback();return}
  stopReferencePlayback();
  const token=referencePlayback.token;
  const code=card.querySelector("span").textContent.trim().replace(/\s+/g," ");
  if(!code)return;
  referencePlayback.card=card;
  card.classList.add("playing");
  card.setAttribute("aria-pressed","true");
  let index=0;
  function next(){
    if(token!==referencePlayback.token)return;
    if(index>=code.length){finishReferencePlayback(token);return}
    const symbol=code[index++];
    if(symbol==="."||symbol==="-"){
      const duration=symbol==="."?MORSE_SETTINGS.dotDuration:MORSE_SETTINGS.dashDuration;
      if(referenceMode==="beep"){
        try{
          const AC=window.AudioContext||window.webkitAudioContext;
          if(AC){
            referenceAudio=referenceAudio||new AC();
            referenceAudio.resume();
            const oscillator=referenceAudio.createOscillator();
            const gain=referenceAudio.createGain();
            const now=referenceAudio.currentTime,durationSeconds=duration/1000;
            oscillator.frequency.value=MORSE_SETTINGS.frequency;
            gain.gain.setValueAtTime(0.001,now);
            gain.gain.exponentialRampToValueAtTime(MORSE_SETTINGS.volume,now+0.01);
            gain.gain.setValueAtTime(MORSE_SETTINGS.volume,now+durationSeconds);
            gain.gain.exponentialRampToValueAtTime(0.001,now+durationSeconds+0.02);
            oscillator.connect(gain);gain.connect(referenceAudio.destination);
            oscillator.start();oscillator.stop(now+durationSeconds+0.03);
            referencePlayback.oscillators.push(oscillator);
          }
        }catch(e){}
      }else{
        card.classList.add("signal-on");
        referencePlayback.timer=setTimeout(()=>{
          if(token!==referencePlayback.token)return;
          card.classList.remove("signal-on");
          referencePlayback.timer=setTimeout(next,MORSE_SETTINGS.elementGap);
        },duration);
        return;
      }
      referencePlayback.timer=setTimeout(next,duration+MORSE_SETTINGS.elementGap);
    }else{
      referencePlayback.timer=setTimeout(next,symbol==="/"?MORSE_SETTINGS.wordGap:MORSE_SETTINGS.letterGap);
    }
  }
  next();
}
document.querySelectorAll("[data-reference-mode]").forEach(button=>button.addEventListener("click",()=>{
  referenceMode=button.dataset.referenceMode;
  stopReferencePlayback();
  document.querySelectorAll("[data-reference-mode]").forEach(option=>{
    const selected=option===button;
    option.classList.toggle("active",selected);
    option.setAttribute("aria-pressed",String(selected));
  });
}));
const referenceGrid=$("referenceGrid");
referenceGrid.querySelectorAll(".code-card").forEach(card=>{
  card.setAttribute("role","button");
  card.setAttribute("tabindex","0");
  card.setAttribute("aria-pressed","false");
  card.addEventListener("click",()=>playReferenceCard(card));
  card.addEventListener("keydown",event=>{
    if(event.key==="Enter"||event.key===" "){
      event.preventDefault();
      playReferenceCard(card);
    }
  });
});
$("referenceSearch").addEventListener("input",()=>{
  stopReferencePlayback();
  const q=$("referenceSearch").value.toLowerCase();
  document.querySelectorAll("#referenceGrid .code-card").forEach(c=>c.style.display=c.dataset.search.toLowerCase().includes(q)?"":"none");
});
const storyMarkdown="## Creation Story: From Learning Morse Code to Building an App with ChatGPT\n\n### 1. The Beginning: Learning Morse Code with ChatGPT\n\nThis project was created entirely using a mobile phone through the ChatGPT mobile app.\n\nIt all started when I decided to learn Morse code using ChatGPT. I created a dedicated Learning Project where I kept all our learning conversations and provided the instructions to guide the lessons.\n\n**The finalized structure we agree to follow**\n```\nMorse Code Learning Structure\nSession | New Characters | Coverage\n--------|----------------|---------\n1       | A–C            | Letters\n2       | D–F            | Letters\n3       | G–I            | Letters\n4       | J–L            | Letters\n5       | M–O            | Letters\n6       | P–R            | Letters\n7       | S–U            | Letters\n8       | V–X            | Letters\n9       | Y–Z            | Letters\n10 onward | 3 at a time  | Numbers and symbols\n\nWe'll use cumulative tests, meaning previously learned\ncharacters will always be included in subsequent tests.\n\nUpdated Test Structure\nEvery session will have:\n* New lesson – Introduce three new characters.\n* Recognition test – Identify Morse codes and their\n  corresponding characters.\n* Decoding test – Decode words containing both new\n  and previously learned characters.\n* Encoding test – Convert given letters or words into\n  Morse code.\n* Communication tip – Introduce a common Morse code\n  signal, abbreviation, or terminology.\n\nWith a cumulative test covering past lessons,\nincluding word decoding.\nI'll also gradually increase the difficulty of the\ntests as your vocabulary grows. 📡\n```\n\n### 2. The Idea: Turning Learning into an Interactive App\n\nAs I progressed through the lessons, I started thinking about creating an application that could help me test and practice what I had learned.\n\nInstead of relying solely on written quizzes, I wanted an interactive application where I could actually experience sending and receiving Morse code through tapping, lights, and sounds.\n\nSo, I asked ChatGPT to help me build it, with the following prompt.\n\n**Original App Creation Prompt**\n```\nCould you help me create this app? To be added in @GitHub\nand viewable through @GitHub Pages?\nThis is a Morse Code Encoding and Decoding App.\nAt the Encoding Page:\n- A tapping section is used to short/long tap or click\n  a signal: a short tap for dot (.) or a long tap for\n  dash (-).\n- There will be an option to translate from\n  \"Morse code tapping\" to \"Letters/numbers/symbols/\n  communication signals like SOS\".\n- There will also be options to turn the \"light on/off\"\n  and enable \"long/short beep sounds\".\nAt the Decoding Page:\n- You could choose either an \"auto random generator\"\n  or \"custom value from you\" for\n  \"letters/numbers/symbols/communication signals\n  like SOS\".\n- The generated content could be presented in\n  \"text form\", \"light\", \"beep\", or \"mixed\" formats\n  for you to \"decode by tapping\".\n- The result will tell you if your tapping is\n  correct or wrong.\nAt the Information Page:\n- It contains all letters, numbers, symbols, and\n  Morse Code Communication Signals (with their\n  definitions), like SOS, including their values\n  in dot/dash, light, and beep formats.\n- There will be another section where you can add\n  more communication signals or words and generate\n  their equivalent Morse code values.\n- This information is stored locally on your device,\n  with options to clear all, copy, edit, back up,\n  and restore from backup.\n```\n\n### 3. Refinement: Adding More Features\n\nAfter seeing the initial concept, I thought of a few additional features that would make the application more useful and enjoyable to practice with.\n\nI provided ChatGPT with another prompt to incorporate these changes.\n\n**Original Feature Enhancement Prompt**\n```\n- Random Message will also include what is in your\n  custom signals & words at reference + Your Personal\n  Library.\n- Encoding could also input from Random or your own\n  message.\n- In encoding, you have a chance first to guess the\n  answer by tapping or just reveal already the answer.\n- Decoding will just be based on random message.\n```\n\n### 4. The Result: From Prompts to a Working Application\n\nAnd now, I’m happy to have achieved the features I originally envisioned with just a few instructions!\n\nWhat started as a simple way to learn Morse code gradually evolved into an interactive application that allows me to practice encoding and decoding through tapping, lights, and sounds.\n\nThe best part? The entire process—from learning Morse code to building the application—was done using only a mobile phone and the ChatGPT mobile app.";
function renderStoryMarkdown(source){
  const lines=source.split(/\r?\n/),out=[];let i=0;
  const inline=s=>esc(s).replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\*\*(.+?)\*\*/g,"<strong>$1</strong>");
  const isTableRow=s=>/^\s*\|.*\|\s*$/.test(s);
  while(i<lines.length){
    const line=lines[i];if(!line.trim()){i++;continue}
    if(/^\s*```/.test(line)){i++;const code=[];while(i<lines.length&&!/^\s*```/.test(lines[i]))code.push(lines[i++]);if(i<lines.length)i++;out.push("<pre><code>"+esc(code.join("\n"))+"</code></pre>");continue}
    if(/^###\s+/.test(line)){out.push("<h3>"+inline(line.replace(/^###\s+/,""))+"</h3>");i++;continue}
    if(/^##\s+/.test(line)){out.push("<h2>"+inline(line.replace(/^##\s+/,""))+"</h2>");i++;continue}
    if(isTableRow(line)&&i+1<lines.length&&/^\s*\|?\s*:?-{3,}/.test(lines[i+1])){
      const cells=s=>s.trim().replace(/^\||\|$/g,"").split("|").map(x=>x.trim());
      const heads=cells(line);i+=2;let html="<div class=\"markdown-table-wrap\"><table><thead><tr>";
      html+=heads.map(x=>"<th>"+inline(x)+"</th>").join("")+"</tr></thead><tbody>";
      while(i<lines.length&&isTableRow(lines[i])){html+="<tr>"+cells(lines[i]).map(x=>"<td>"+inline(x)+"</td>").join("")+"</tr>";i++}
      out.push(html+"</tbody></table></div>");continue;
    }
    if(/^\s*[*-]\s+/.test(line)){let html="<ul>";while(i<lines.length&&/^\s*[*-]\s+/.test(lines[i])){html+="<li>"+inline(lines[i].replace(/^\s*[*-]\s+/,""))+"</li>";i++}out.push(html+"</ul>");continue}
    const paragraph=[line.trim()];i++;
    while(i<lines.length&&lines[i].trim()&&!/^#{2,3}\s/.test(lines[i])&&!/^\s*```/.test(lines[i])&&!/^\s*[*-]\s+/.test(lines[i])&&!isTableRow(lines[i]))paragraph.push(lines[i++].trim());
    out.push("<p>"+inline(paragraph.join(" "))+"</p>");
  }return out.join("");
}
$("storyMarkdown").innerHTML=renderStoryMarkdown(storyMarkdown);
$("toggleStory").addEventListener("click",()=>{const content=$("storyContent"),opening=content.classList.contains("hidden");content.classList.toggle("hidden",!opening);$("toggleStory").textContent=opening?"Close the story":"Read the story";$("toggleStory").setAttribute("aria-expanded",String(opening));});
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