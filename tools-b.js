/* bölüm 2: Network, IoT, Enerji (20 araç) */
window.LAB.push(
{id:"cidr", d:"Network", n:"CIDR host sayısı", desc:"Önek uzunluğundan kullanılabilir host sayısı.",
 f:"2^(32−önek) − 2", fields:[["prefix","Önek (/24)",24]],
 calc:v=>({r:Math.max(0,Math.pow(2,32-v.prefix)-2),u:"host"}), test:{v:{prefix:24},e:254,tol:0}},

{id:"vlsm", d:"Network", n:"Alt ağ bölme", desc:"Bir bloğu daha küçük öneklere bölünce kaç ağ çıkar.",
 f:"2^(yeni−eski)", fields:[["from","Mevcut önek",24],["to","Yeni önek",26]],
 calc:v=>({r:v.to>=v.from?Math.pow(2,v.to-v.from):0,u:"alt ağ"}), test:{v:{from:24,to:26},e:4,tol:0}},

{id:"fiber-budget", d:"Network", n:"Fiber kayıp bütçesi", desc:"Konnektör, splice, mesafe ve pay toplamı.",
 f:"konnektör×0,3 + splice×0,1 + km×dB/km + pay", fields:[["c","Konnektör",4],["s","Splice",2],["km","Mesafe (km)",2],["loss","dB/km",0.35],["m","Pay (dB)",3]],
 calc:v=>({r:v.c*0.3+v.s*0.1+v.km*v.loss+v.m,u:"dB"}), test:{v:{c:4,s:2,km:2,loss:0.35,m:3},e:5.1,tol:1e-9}},

{id:"transfer", d:"Network", n:"Transfer süresi", desc:"Veri hacmi ve hızından indirme süresi.",
 f:"GB×8×1024 / Mbps", fields:[["gb","Veri (GB)",10],["mbps","Hız (Mbps)",1000]],
 calc:v=>({r:v.mbps?(v.gb*8*1024)/v.mbps:0,u:"saniye"}), test:{v:{gb:10,mbps:1000},e:81.92,tol:0.01}},

{id:"wifi-24", d:"Network", n:"2.4 GHz çakışmasız kanal", desc:"2.4 GHz'de örtüşmeyen kanal sayısı.",
 f:"1, 6, 11 → 3", fields:[["x","Bant (sabit)",2.4]],
 calc:v=>({r:3,u:"kanal"}), test:{v:{x:2.4},e:3,tol:0}},

{id:"vlan-count", d:"Network", n:"VLAN planı", desc:"Segment sayısından toplam VLAN ihtiyacı (yönetim + native).",
 f:"segment + 2", fields:[["seg","Segment",6]],
 calc:v=>({r:v.seg+2,u:"VLAN"}), test:{v:{seg:6},e:8,tol:0}},

{id:"latency", d:"Network", n:"Gecikme bütçesi", desc:"Taban gecikme + hop başına ek süre.",
 f:"taban + hop×süre", fields:[["base","Taban (ms)",5],["hops","Hop",4],["per","Hop başına (ms)",0.2]],
 calc:v=>({r:v.base+v.hops*v.per,u:"ms"}), test:{v:{base:5,hops:4,per:0.2},e:5.8,tol:1e-9}},

{id:"sensor-scale", d:"IoT", n:"4–20 mA ölçekleme", desc:"Akım değerini mühendislik birimine çevirir.",
 f:"(mA−4)/16×(üst−alt)+alt", fields:[["ma","Akım (mA)",12],["lo","Alt sınır",0],["hi","Üst sınır",100]],
 calc:v=>({r:(v.ma-4)/16*(v.hi-v.lo)+v.lo,u:"birim"}), test:{v:{ma:12,lo:0,hi:100},e:50,tol:1e-9}},

{id:"lora-budget", d:"IoT", n:"LoRa link bütçesi", desc:"Verici gücü, hassasiyet, kazanç ve kayıplardan menzil marjı.",
 f:"tx − hassasiyet + kazanç − kayıp", fields:[["tx","TX (dBm)",14],["sens","Hassasiyet (dBm)",-137],["g","Kazanç (dB)",4],["l","Kayıp (dB)",1]],
 calc:v=>({r:v.tx-v.sens+v.g-v.l,u:"dB marj"}), test:{v:{tx:14,sens:-137,g:4,l:1},e:154,tol:1e-9}},

{id:"battery-life", d:"IoT", n:"Batarya ömrü", desc:"Kapasite ve ortalama akımdan çalışma süresi.",
 f:"mAh / mA", fields:[["cap","Kapasite (mAh)",3000],["avg","Ortalama akım (mA)",25]],
 calc:v=>({r:v.avg?v.cap/v.avg:0,u:"saat"}), test:{v:{cap:3000,avg:25},e:120,tol:1e-9}},

{id:"mqtt-topic", d:"IoT", n:"MQTT topic üret", desc:"Bileşenlerden hiyerarşik topic oluşturur.",
 f:"site/cihaz/metrik", fields:[["site","Site","dc1"],["dev","Cihaz","ups"],["m","Metrik","load"]],
 calc:v=>({r:[v.site,v.dev,v.m].join("/").toLowerCase().replace(/\s+/g,"-"),u:"topic"}), test:{v:{site:"dc1",dev:"ups",m:"load"},e:"dc1/ups/load",tol:0}},

{id:"bitfield", d:"IoT", n:"Bit alanı çöz", desc:"Ham değerden kaydırma ve maskeyle alan çıkarır.",
 f:"(ham >> kaydırma) & maske", fields:[["raw","Ham değer",180],["shift","Kaydırma",2],["mask","Maske",15]],
 calc:v=>({r:(v.raw>>v.shift)&v.mask,u:"alan"}), test:{v:{raw:180,shift:2,mask:15},e:13,tol:0}},

{id:"nyquist", d:"IoT", n:"Örnekleme hızı", desc:"Örtüşmesiz örnekleme için gereken minimum hız.",
 f:"2×bant genişliği", fields:[["bw","Bant genişliği (Hz)",1000]],
 calc:v=>({r:2*v.bw,u:"Hz"}), test:{v:{bw:1000},e:2000,tol:0}},

{id:"node-capacity", d:"IoT", n:"Gateway düğüm kapasitesi", desc:"Kanal, paket ve aralıkla sınırlı düğüm sayısı.",
 f:"floor(3600/(aralık×paket))×kanal", fields:[["iv","Aralık (sn)",60],["pk","Paket/düğüm",2],["ch","Kanal",8]],
 calc:v=>({r:v.iv&&v.pk?Math.floor(3600/(v.iv*v.pk))*v.ch:0,u:"düğüm"}), test:{v:{iv:60,pk:2,ch:8},e:240,tol:0}},

{id:"pue", d:"Enerji", n:"PUE", desc:"Tesis enerjisinin IT enerjisine oranı.",
 f:"tesis / IT", fields:[["fac","Tesis (kWh)",1500],["it","IT (kWh)",1000]],
 calc:v=>({r:v.it?v.fac/v.it:0,u:"PUE"}), test:{v:{fac:1500,it:1000},e:1.5,tol:1e-9}},

{id:"kwh-cost", d:"Enerji", n:"Elektrik maliyeti", desc:"Tüketim ve birim fiyattan maliyet.",
 f:"kWh×fiyat", fields:[["kwh","Tüketim (kWh)",10000],["p","Birim fiyat",3.5]],
 calc:v=>({r:v.kwh*v.p,u:"tutar"}), test:{v:{kwh:10000,p:3.5},e:35000,tol:1e-9}},

{id:"co2", d:"Enerji", n:"Karbon (kapsam 2)", desc:"Elektrik tüketiminden emisyon.",
 f:"kWh×şebeke faktörü", fields:[["kwh","Tüketim (kWh)",10000],["f","Faktör (kg/kWh)",0.44]],
 calc:v=>({r:v.kwh*v.f,u:"kg CO₂e"}), test:{v:{kwh:10000,f:0.44},e:4400,tol:1e-9}},

{id:"cooling-load", d:"Enerji", n:"Soğutma yükü (su)", desc:"Debi ve sıcaklık farkından çekilen ısı.",
 f:"L/dk×4,186×ΔT/60", fields:[["lpm","Debi (L/dk)",600],["dt","ΔT (°C)",8]],
 calc:v=>({r:v.lpm*4.186*v.dt/60,u:"kW"}), test:{v:{lpm:600,dt:8},e:334.88,tol:0.01}},

{id:"ups-eff", d:"Enerji", n:"UPS verimi", desc:"Çıkış gücünün giriş gücüne oranı.",
 f:"çıkış / giriş", fields:[["out","Çıkış (kW)",900],["in","Giriş (kW)",1000]],
 calc:v=>({r:v.in?(v.out/v.in)*100:0,u:"%"}), test:{v:{out:900,in:1000},e:90,tol:1e-9}},

{id:"heat-reuse", d:"Enerji", n:"Geri kazanılabilir ısı", desc:"Tesis yükünün geri kazanılabilir payı.",
 f:"yük×pay", fields:[["kw","Yük (kW)",500],["share","Pay (0,3)",0.3]],
 calc:v=>({r:v.kw*v.share,u:"kW"}), test:{v:{kw:500,share:0.3},e:150,tol:1e-9}}
);
