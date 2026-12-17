/* 50 mini araç — bölüm 1: AI/LLM, Finans, IT/BT (22 araç) */
window.LAB = window.LAB || [];

/* Form girdisi string gelir; sayısal alanları sayıya çevirir. Sayfa ve node testi aynı
   fonksiyonu kullanır ki "form yolu" da test edilmiş olsun. */
window.LAB_coerce = function(raw, def){
  var s = String(raw == null ? "" : raw).trim();
  if(s === "") return raw;
  var n = Number(s.replace(",", "."));
  return (typeof def === "number" && !isNaN(n)) ? n : raw;
};

window.LAB.push(
{id:"token-cost", d:"AI / LLM", n:"Token maliyeti", desc:"Bir isteğin giriş/çıkış token maliyetini hesaplar.",
 f:"giriş/1e6×giriş fiyatı + çıkış/1e6×çıkış fiyatı", fields:[["in","Giriş token",1000000],["out","Çıkış token",500000],["pin","Giriş fiyatı ($/1M)",3],["pout","Çıkış fiyatı ($/1M)",15]],
 calc:v=>({r:v.in/1e6*v.pin+v.out/1e6*v.pout,u:"USD"}), test:{v:{in:1e6,out:5e5,pin:3,pout:15},e:10.5,tol:1e-6}},

{id:"context-budget", d:"AI / LLM", n:"Bağlam bütçesi", desc:"Sistem promptu ve geçmiş düşüldükten sonra kalan token.",
 f:"bağlam − sistem − geçmiş − ayırma", fields:[["ctx","Bağlam penceresi",128000],["sys","Sistem promptu",1500],["hist","Geçmiş",40000],["res","Yanıt için ayırma",8000]],
 calc:v=>({r:v.ctx-v.sys-v.hist-v.res,u:"token"}), test:{v:{ctx:128000,sys:1500,hist:40000,res:8000},e:78500,tol:1}},

{id:"chunk-plan", d:"AI / LLM", n:"Parça (chunk) planı", desc:"Örtüşmeli bölmede kaç parça çıkar.",
 f:"ceil((uzunluk − örtüşme) / (boyut − örtüşme))", fields:[["len","Metin uzunluğu",10000],["size","Parça boyu",800],["ov","Örtüşme",100]],
 calc:v=>({r:Math.max(1,Math.ceil((v.len-v.ov)/(v.size-v.ov))),u:"parça"}), test:{v:{len:10000,size:800,ov:100},e:15,tol:0}},

{id:"cosine", d:"AI / LLM", n:"Kosinüs benzerliği", desc:"İki gömme vektörünün benzerliği (virgülle ayrılmış).",
 f:"A·B / (|A|·|B|)", fields:[["a","Vektör A","1, 0"],["b","Vektör B","1, 0"]],
 calc:v=>{const A=String(v.a).split(",").map(Number),B=String(v.b).split(",").map(Number);
  const dot=A.reduce((s,x,i)=>s+x*(B[i]||0),0),na=Math.hypot(...A),nb=Math.hypot(...B);
  return {r:na&&nb?dot/(na*nb):0,u:"0–1"};}, test:{v:{a:"1,0",b:"1,0"},e:1,tol:1e-9}},

{id:"rag-recall", d:"AI / LLM", n:"RAG geri çağırma", desc:"Getirilen ilgili parçaların, gerçekten ilgili olanlara oranı.",
 f:"getirilen ilgili / toplam ilgili", fields:[["hit","Getirilen ilgili",8],["rel","Toplam ilgili",10]],
 calc:v=>({r:v.rel?v.hit/v.rel:0,u:"oran"}), test:{v:{hit:8,rel:10},e:0.8,tol:1e-9}},

{id:"cite-ratio", d:"AI / LLM", n:"Atıf oranı", desc:"Yanıttaki iddiaların kaçının kaynağı var.",
 f:"atıflı iddia / toplam iddia", fields:[["cited","Atıflı iddia",18],["claims","Toplam iddia",20]],
 calc:v=>({r:v.claims?v.cited/v.claims:0,u:"oran"}), test:{v:{cited:18,claims:20},e:0.9,tol:1e-9}},

{id:"vram", d:"AI / LLM", n:"VRAM ihtiyacı", desc:"Nicemlenmiş model ağırlığı + KV önbellek.",
 f:"parametre×bit/8 + KV", fields:[["p","Parametre (milyar)",7],["bits","Nicemleme (bit)",4],["kv","KV önbellek (GB)",1.5]],
 calc:v=>({r:v.p*v.bits/8+v.kv,u:"GB"}), test:{v:{p:7,bits:4,kv:1.5},e:5,tol:1e-9}},

{id:"tps-user", d:"AI / LLM", n:"Kullanıcı başına hız", desc:"Toplam çıktı hızını eşzamanlı kullanıcıya böler.",
 f:"toplam token/sn / kullanıcı", fields:[["tps","Toplam token/sn",1200],["u","Eşzamanlı kullanıcı",8]],
 calc:v=>({r:v.u?v.tps/v.u:0,u:"token/sn"}), test:{v:{tps:1200,u:8},e:150,tol:1e-9}},

{id:"compound", d:"Finans", n:"Bileşik getiri", desc:"Ana paranın n dönem sonundaki değeri.",
 f:"P×(1+r)^n", fields:[["p","Ana para",1000],["r","Dönem faizi (0,05 = %5)",0.05],["n","Dönem",10]],
 calc:v=>({r:v.p*Math.pow(1+v.r,v.n),u:"tutar"}), test:{v:{p:1000,r:0.05,n:10},e:1628.894626777442,tol:0.01}},

{id:"npv", d:"Finans", n:"NPV", desc:"Eşit nakit akışının bugünkü net değeri.",
 f:"Σ CF/(1+r)^t − yatırım", fields:[["cf","Yıllık nakit akışı",1000],["r","İskonto (0,10)",0.1],["n","Yıl",3],["inv","İlk yatırım",2000]],
 calc:v=>{let s=0;for(let t=1;t<=v.n;t++)s+=v.cf/Math.pow(1+v.r,t);return {r:s-v.inv,u:"tutar"};},
 test:{v:{cf:1000,r:0.1,n:3,inv:2000},e:486.8518,tol:0.01}},

{id:"loan-pay", d:"Finans", n:"Kredi taksiti", desc:"Eşit taksitli kredinin aylık ödemesi.",
 f:"P×r / (1−(1+r)^−n)", fields:[["p","Kredi",100000],["r","Aylık faiz (0,012)",0.012],["n","Ay",60]],
 calc:v=>({r:v.p*v.r/(1-Math.pow(1+v.r,-v.n)),u:"aylık"}), test:{v:{p:100000,r:0.012,n:60},e:2348.0,tol:1.5}},

{id:"breakeven", d:"Finans", n:"Başabaş noktası", desc:"Sabit gideri karşılamak için gereken satış adedi.",
 f:"sabit / (fiyat − değişken)", fields:[["fixed","Sabit gider",50000],["price","Birim fiyat",25],["var","Birim değişken",15]],
 calc:v=>({r:v.price-v.var?v.fixed/(v.price-v.var):0,u:"adet"}), test:{v:{fixed:50000,price:25,var:15},e:5000,tol:1e-6}},

{id:"vat", d:"Finans", n:"KDV dahil fiyat", desc:"KDV oranıyla brüt tutarı hesaplar.",
 f:"net×(1+oran)", fields:[["net","Net tutar",100],["rate","KDV oranı (0,20)",0.2]],
 calc:v=>({r:v.net*(1+v.rate),u:"tutar"}), test:{v:{net:100,rate:0.2},e:120,tol:1e-9}},

{id:"tco", d:"Finans", n:"5 yıllık TCO", desc:"Yatırım + yıllık işletme maliyetleri.",
 f:"capex + yıl×(enerji+opex)", fields:[["cap","Yatırım",100000],["y","Yıl",5],["en","Yıllık enerji",12000],["op","Yıllık diğer",3000]],
 calc:v=>({r:v.cap+v.y*(v.en+v.op),u:"tutar"}), test:{v:{cap:100000,y:5,en:12000,op:3000},e:175000,tol:1e-6}},

{id:"payback", d:"Finans", n:"Geri ödeme süresi", desc:"Yatırımın kaç yılda geri döndüğü.",
 f:"yatırım / yıllık tasarruf", fields:[["cap","Yatırım",60000],["save","Yıllık tasarruf",15000]],
 calc:v=>({r:v.save?v.cap/v.save:0,u:"yıl"}), test:{v:{cap:60000,save:15000},e:4,tol:1e-9}},

{id:"ups-runtime", d:"IT / BT", n:"UPS autonomi", desc:"Batarya enerjisi ve yükten çalışma süresi.",
 f:"Wh×verim / yük × 60", fields:[["wh","Batarya (Wh)",9600],["eff","Verim (0,95)",0.95],["load","Yük (W)",3000]],
 calc:v=>({r:(v.wh*v.eff/v.load)*60,u:"dakika"}), test:{v:{wh:9600,eff:0.95,load:3000},e:182.4,tol:0.01}},

{id:"raid", d:"IT / BT", n:"RAID kullanılabilir kapasite", desc:"RAID5/6/10 için kullanılabilir alan.",
 f:"(n−parity)×disk  veya  n/2×disk", fields:[["n","Disk sayısı",6],["size","Disk (TB)",8],["lvl","Seviye (5/6/10)",5]],
 calc:v=>{const p=v.lvl===5?1:v.lvl===6?2:0;const u=v.lvl===10?v.n/2:(v.n-p);return {r:Math.max(0,u*v.size),u:"TB"};},
 test:{v:{n:6,size:8,lvl:5},e:40,tol:1e-9}},

{id:"mttr", d:"IT / BT", n:"MTTR", desc:"Ortalama onarım süresi.",
 f:"toplam duruş / arıza sayısı", fields:[["down","Toplam duruş (saat)",12],["fail","Arıza sayısı",3]],
 calc:v=>({r:v.fail?v.down/v.fail:0,u:"saat"}), test:{v:{down:12,fail:3},e:4,tol:1e-9}},

{id:"availability", d:"IT / BT", n:"Erişilebilirlik ve yıllık duruş", desc:"MTBF/MTTR'dan erişilebilirlik ve yıllık duruş.",
 f:"MTBF/(MTBF+MTTR)", fields:[["mtbf","MTBF (saat)",2000],["mttr","MTTR (saat)",4]],
 calc:v=>{const a=v.mtbf/(v.mtbf+v.mttr);return {r:a*100,u:"% (yıllık duruş: "+(525600*(1-a)).toFixed(0)+" dk)"};},
 test:{v:{mtbf:2000,mttr:4},e:99.8003992,tol:0.001}},

{id:"backup-window", d:"IT / BT", n:"Yedekleme penceresi", desc:"Veri hacmi ve hızından gereken süre.",
 f:"GB×1024 / (MB/s×3600)", fields:[["gb","Veri (GB)",500],["mbps","Hız (MB/s)",150]],
 calc:v=>({r:v.mbps?(v.gb*1024)/(v.mbps*3600):0,u:"saat"}), test:{v:{gb:500,mbps:150},e:0.9481,tol:0.001}},

{id:"license", d:"IT / BT", n:"Lisans maliyeti", desc:"Kullanıcı veya çekirdek bazlı yıllık maliyet.",
 f:"adet×birim fiyat", fields:[["n","Adet",250],["p","Birim fiyat",12]],
 calc:v=>({r:v.n*v.p,u:"tutar/yıl"}), test:{v:{n:250,p:12},e:3000,tol:1e-9}},

{id:"rack-power", d:"IT / BT", n:"Rack güç ihtiyacı", desc:"Cihaz güçlerinden rack yükü ve yedeklilik payı.",
 f:"adet×W/1000×faktör", fields:[["n","Cihaz",12],["w","Cihaz başına (W)",450],["f","Yedeklilik faktörü",1.2]],
 calc:v=>({r:v.n*v.w/1000*v.f,u:"kW"}), test:{v:{n:12,w:450,f:1.2},e:6.48,tol:1e-9}}
);
