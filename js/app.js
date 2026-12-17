const tracks=[
 {title:"Texas Dirt Road",artist:"Palmy Flask Studio",style:"Texas country",freq:196},
 {title:"Red Dirt Heart",artist:"Palmy Flask Studio",style:"Red dirt",freq:220},
 {title:"808 Truck Night",artist:"Palmy Flask Studio",style:"808 trap",freq:110},
 {title:"Gulf Breeze Morning",artist:"Palmy Flask Studio",style:"Pop",freq:262},
 {title:"Cowboy Boots",artist:"Palmy Flask Studio",style:"Country",freq:247},
 {title:"Galaxy Drive",artist:"Palmy Flask Studio",style:"Electronic",freq:330}];
let ctx,osc,gain,current=null;
function playTrack(i){stopTrack();current=tracks[i];ctx=new (window.AudioContext||window.webkitAudioContext)();osc=ctx.createOscillator();gain=ctx.createGain();osc.frequency.value=current.freq;osc.type="triangle";gain.gain.value=.08;osc.connect(gain).connect(ctx.destination);osc.start();
 document.getElementById("now").textContent="▶ "+current.title+" — "+current.artist+" (generated preview)";
 setTimeout(stopTrack,12000);}
function stopTrack(){try{osc&&osc.stop()}catch(e){} try{ctx&&ctx.close()}catch(e){} osc=null;ctx=null;const n=document.getElementById("now");if(n)n.textContent="Pick a song";}
function render(list){const el=document.getElementById("tracks");if(!el)return;el.innerHTML=list.map((t,i)=>`<div class="card"><div class="cover">♪</div><h3>${t.title}</h3><p>${t.artist}<br>${t.style}</p><button onclick="playTrack(${tracks.indexOf(t)})">Play</button></div>`).join("")}
function searchSongs(q){render(tracks.filter(t=>(t.title+t.artist+t.style).toLowerCase().includes(q.toLowerCase())))}
document.addEventListener("DOMContentLoaded",()=>render(tracks));
