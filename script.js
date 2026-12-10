(() => {
 const fmt = v => v == null ? "—" : new Intl.NumberFormat("uk-UA",{maximumFractionDigits:2}).format(v);
 const select=document.getElementById("indicatorSelect");
 if(!select || typeof DATA==="undefined") return;
 DATA.forEach(d=>{const o=document.createElement("option");o.value=d.id;o.textContent=d.name;select.append(o);});
 const chosen=()=>DATA.find(d=>d.id===select.value)||DATA[0];
 function draw(){
  const d=chosen(), canvas=document.getElementById("indicatorChart"), ctx=canvas.getContext("2d"), rect=canvas.getBoundingClientRect(), ratio=window.devicePixelRatio||1;
  canvas.width=Math.max(1,Math.floor(rect.width*ratio));canvas.height=Math.max(1,Math.floor(rect.height*ratio));ctx.setTransform(ratio,0,0,ratio,0,0);
  const w=rect.width,h=rect.height,p={l:58,r:18,t:20,b:42}, vals=d.values.filter(v=>v!==null), min=Math.min(0,...vals), max=Math.max(...vals), span=(max-min)||1;
  const x=i=>p.l+i*(w-p.l-p.r)/(d.values.length-1), y=v=>h-p.b-(v-min)/span*(h-p.t-p.b);
  ctx.clearRect(0,0,w,h);ctx.font="11px DM Sans, sans-serif";ctx.fillStyle="#748196";ctx.strokeStyle="#e7ecf2";ctx.lineWidth=1;
  for(let i=0;i<=4;i++){let v=min+span*i/4, yy=y(v);ctx.beginPath();ctx.moveTo(p.l,yy);ctx.lineTo(w-p.r,yy);ctx.stroke();ctx.fillText(fmt(v),4,yy+4);}
  ctx.strokeStyle="#356ca8";ctx.lineWidth=2.5;ctx.beginPath();let started=false;
  d.values.forEach((v,i)=>{if(v===null){started=false;return;}if(!started){ctx.moveTo(x(i),y(v));started=true;}else ctx.lineTo(x(i),y(v));});ctx.stroke();
  d.values.forEach((v,i)=>{if(v===null)return;ctx.beginPath();ctx.arc(x(i),y(v),3.5,0,Math.PI*2);ctx.fillStyle="#234f86";ctx.fill();ctx.fillStyle="#748196";ctx.textAlign="center";ctx.fillText(String(d.years[i]),x(i),h-15);});
  ctx.textAlign="left";
  document.getElementById("chartUnit").textContent=d.unit;
  const first=d.values.find(v=>v!==null),last=[...d.values].reverse().find(v=>v!==null);
  document.getElementById("chartSummary").textContent=`Динаміка: ${fmt(first)} (${d.years[d.values.findIndex(v=>v!==null)]}) → ${fmt(last)} (${[...d.years].reverse()[d.values.slice().reverse().findIndex(v=>v!==null)]}). ${d.assessment}`;
 }
 select.addEventListener("change",draw);window.addEventListener("resize",draw);select.value="debt";draw();
 const body=document.getElementById("summaryTable");
 DATA.forEach(d=>{const indexes=d.values.map((v,i)=>v===null?-1:i).filter(i=>i>=0);if(!indexes.length)return;const a=indexes[0],b=indexes[indexes.length-1],delta=d.values[b]-d.values[a];const tr=document.createElement("tr");[d.name,`${d.years[a]}–${d.years[b]}`,fmt(d.values[a]),fmt(d.values[b]),`${delta>0?"+":""}${fmt(delta)}`].forEach(t=>{const td=document.createElement("td");td.textContent=t;tr.append(td);});body.append(tr);});
 const tables=document.getElementById("dataTables");
 DATA.forEach(d=>{const card=document.createElement("article");card.className="data-card";const title=document.createElement("h3");title.textContent=d.name;card.append(title);const unit=document.createElement("div");unit.className="unit";unit.textContent=d.unit;card.append(unit);
  const wrap=document.createElement("div");wrap.className="table-wrap";const table=document.createElement("table"),thead=document.createElement("thead"),hr=document.createElement("tr");
  ["Рік","Значення"].forEach(v=>{const th=document.createElement("th");th.textContent=v;hr.append(th);});thead.append(hr);table.append(thead);
  const tb=document.createElement("tbody");d.years.forEach((yr,i)=>{const tr=document.createElement("tr");[yr,fmt(d.values[i])].forEach(v=>{const td=document.createElement("td");td.textContent=v;tr.append(td);});tb.append(tr);});table.append(tb);wrap.append(table);card.append(wrap);
  const p=document.createElement("p");p.textContent=`Оцінка у вихідному файлі: ${d.assessment}${d.mean!==null?" Середнє у файлі: "+fmt(d.mean)+".":""}`;card.append(p);tables.append(card);
 });
})();