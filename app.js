if("serviceWorker" in navigator){navigator.serviceWorker.register("./service-worker.js");}
const START=80,PAYOUT=0.88;let trades=JSON.parse(localStorage.getItem("tracker")||"[]");
function save(){localStorage.setItem("tracker",JSON.stringify(trades));render();}
function addTrade(r){trades.push({r,t:new Date().toLocaleString()});save();}
function undoTrade(){if(trades.length){trades.pop();save();}}
function resetAll(){if(confirm("Reset dati?")){trades=[];save();}}
function exportCSV(){let csv="Data,Esito
"+trades.map(x=>x.t+","+x.r).join("
");let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv]));a.download='trades.csv';a.click();}
function render(){let bal=START,w=0,gw=0,gl=0,pts=[START];for(const x of trades){if(x.r==='W'){w++;bal+=PAYOUT;gw+=PAYOUT;}else{bal-=1;gl+=1;}pts.push(bal);}document.getElementById('saldo').textContent=bal.toFixed(2)+' €';let wr=trades.length?w/trades.length*100:0;document.getElementById('wr').textContent='Win Rate '+wr.toFixed(1)+'%';document.getElementById('roi').textContent='ROI '+(((bal-START)/START)*100).toFixed(1)+'%';document.getElementById('pf').textContent='PF '+(gl?(gw/gl).toFixed(2):'0');document.getElementById('stats').textContent=trades.length+' trade';let c=document.getElementById('chart'),ctx=c.getContext('2d');ctx.clearRect(0,0,c.width,c.height);let mn=Math.min(...pts),mx=Math.max(...pts);ctx.beginPath();for(let i=0;i<pts.length;i++){let x=10+i*(580/Math.max(1,pts.length-1));let y=200-((pts[i]-mn)/Math.max(1,mx-mn))*170;i?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.strokeStyle='#2563eb';ctx.lineWidth=3;ctx.stroke();}render();