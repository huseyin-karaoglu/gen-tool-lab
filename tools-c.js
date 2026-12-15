/* bölüm 3: Güvenlik/Uyum, Operasyon (8 araç) → toplam 50 */
window.LAB.push(
{id:"incident-clock", d:"Güvenlik / Uyum", n:"24/72 saat sayacı", desc:"Olay tespitinden bu yana geçen süreye göre kalan bildirim süresi.",
 f:"24−geçen · 72−geçen", fields:[["el","Geçen süre (saat)",6.5]],
 calc:v=>{const a=24-v.el,b=72-v.el;return {r:Math.max(0,a).toFixed(1)+" sa / "+Math.max(0,b).toFixed(1)+" sa",u:"ilk uyarı / bildirim"};},
 test:{v:{el:6.5},e:"17.5 sa / 65.5 sa",tol:0}},

{id:"entropy", d:"Güvenlik / Uyum", n:"Parola entropisi", desc:"Uzunluk ve alfabe büyüklüğünden entropi (bit).",
 f:"uzunluk×log2(alfabe)", fields:[["len","Uzunluk",12],["alpha","Alfabe boyu",62]],
 calc:v=>({r:v.len*Math.log2(v.alpha),u:"bit"}), test:{v:{len:12,alpha:62},e:71.45,tol:0.05}},

{id:"risk-score", d:"Güvenlik / Uyum", n:"Risk skoru", desc:"Olasılık × etki (5×5 matris).",
 f:"olasılık×etki", fields:[["p","Olasılık (1–5)",4],["i","Etki (1–5)",5]],
 calc:v=>({r:v.p*v.i,u:"/25"}), test:{v:{p:4,i:5},e:20,tol:0}},

{id:"rto-rpo", d:"Güvenlik / Uyum", n:"RPO veri kaybı", desc:"RPO süresi boyunca üretilen veri miktarı.",
 f:"hız×RPO/60", fields:[["rate","Veri hızı (GB/saat)",100],["rpo","RPO (dakika)",15]],
 calc:v=>({r:v.rate*v.rpo/60,u:"GB"}), test:{v:{rate:100,rpo:15},e:25,tol:1e-9}},

{id:"nis2-scope", d:"Güvenlik / Uyum", n:"NIS2 kapsam testi", desc:"Sektör ve büyüklük eşiğine göre kapsam değerlendirmesi.",
 f:"sektör=1 ve (çalışan≥50 veya ciro≥10M)", fields:[["sector","Kapsam sektörü (1/0)",1],["emp","Çalışan",120],["rev","Ciro (m€)",8]],
 calc:v=>{const inc=v.sector===1&&(v.emp>=50||v.rev>=10);return {r:inc?"Kapsamda":"Kapsam dışı (gerekçeyi yaz)","u":""};},
 test:{v:{sector:1,emp:120,rev:8},e:"Kapsamda",tol:0}},

{id:"sla-credit", d:"Operasyon", n:"SLA kredi oranı", desc:"Duruş oranına göre kredi yüzdesi (kademeli).",
 f:"duruş/dönem → kademe", fields:[["down","Duruş (saat)",4],["per","Dönem (saat)",720]],
 calc:v=>{const r=v.per?v.down/v.per*100:0;const c=r<=0.1?0:r<=0.5?5:r<=1?10:25;return {r:c,u:"% kredi (duruş "+r.toFixed(3)+"%)"};},
 test:{v:{down:4,per:720},e:10,tol:0}},

{id:"ac-dc", d:"Operasyon", n:"AC→DC güç", desc:"AC giriş gücünden DC çıkış gücü.",
 f:"AC×verim", fields:[["ac","AC (kW)",100],["eff","Verim (0,94)",0.94]],
 calc:v=>({r:v.ac*v.eff,u:"kW DC"}), test:{v:{ac:100,eff:0.94},e:94,tol:1e-9}},

{id:"cost-rack", d:"Operasyon", n:"Rack başına maliyet", desc:"Aylık toplam maliyetin rack sayısına bölümü.",
 f:"aylık / rack", fields:[["m","Aylık maliyet",24000],["n","Rack",30]],
 calc:v=>({r:v.n?v.m/v.n:0,u:"tutar/rack"}), test:{v:{m:24000,n:30},e:800,tol:1e-9}}
);
