# gen-tool-lab — 50 çalışan araç

> **Adlandırma:** [`<alan>-<konu>-<tip>`](https://github.com/huseyin-karaoglu/gen-idea-atlas/blob/main/standards/repo-naming.md) standardına uyar.

Tek sayfada **50 mini araç**: yapay zekâ/LLM maliyeti, finans, IT/BT, ağ, IoT, enerji, uyum ve
operasyon. Her araç kendi formülünü gösterir, girdiyi alır, sonucu hesaplar — ve sayfa açılırken
**kendi test vakasını** çalıştırır. Üstteki rozet ya `50/50 öz-test geçti` der ya da kırmızıya döner.

**Canlı:** https://huseyin-karaoglu.github.io/gen-tool-lab/

## Neden böyle

Sertifika listesi bir iddiadır; çalışan hesap bir kanıttır. Bu yüzden her araç üç şeyi birlikte verir:

1. **Formül** — kutuda yazılı, gizli değil. Yanlışsa tartışabilirsin.
2. **Sonuç** — girdiye göre anında, birim etiketli.
3. **Öz-test** — her araç, tanımlı bir vaka ile kendi kendini doğrular; ayrıca formdan gelen
   string girdiyle de aynı sonucu vermek zorundadır. Test geçmeyen araç yayına girmez.

Bağımsız doğrulama tarayıcı olmadan da çalışır:

```bash
node tests/selftest.mjs   # 50 araç · 8 alan · 50 sayısal + 50 form-girdisi testi
```

## İçerik

| Alan | Araç | Örnek |
|---|---|---|
| AI / LLM | 8 | token maliyeti, bağlam bütçesi, chunk planı, kosinüs benzerliği, RAG recall, atıf oranı, VRAM, kullanıcı başına hız |
| Finans | 7 | bileşik getiri, NPV, kredi taksiti, başabaş, KDV, 5 yıllık TCO, geri ödeme |
| IT / BT | 7 | UPS autonomi, RAID kapasite, MTTR, erişilebilirlik, yedek penceresi, lisans, rack gücü |
| Network | 7 | CIDR, alt ağ bölme, fiber kayıp bütçesi, transfer süresi, Wi-Fi kanal, VLAN, gecikme |
| IoT | 7 | 4–20 mA ölçekleme, LoRa link bütçesi, batarya ömrü, MQTT topic, bit alanı, Nyquist, düğüm kapasitesi |
| Enerji | 6 | PUE, kWh maliyeti, karbon, soğutma yükü, UPS verimi, atık ısı |
| Güvenlik / Uyum | 5 | 24/72 saat sayacı, parola entropisi, risk skoru, RPO kaybı, NIS2 kapsam testi |
| Operasyon | 3 | SLA kredi oranı, AC→DC güç, rack başına maliyet |

## Yeni araç eklemek

`tools-a|b|c.js` içine tek nesne ekle:

```js
{id:"ornek", d:"Alan", n:"Araç adı", desc:"Ne yapar.",
 f:"formül metni", fields:[["x","Girdi",10]],
 calc:v=>({r:v.x*2, u:"birim"}), test:{v:{x:10}, e:20, tol:1e-9}}
```

Testi yazmadan ekleme: `node tests/selftest.mjs` kırmızı yanar. Kural bu.

## Sınırlar

- Araçlar standart formülleri uygular; tesis/proje gerçekliği (vergi, tarife, ekipman verisi) yerel
  parametreye bağlıdır.
- Sonuçlar mühendislik hesabı içindir; resmî rapor/beyan yerine geçmez.
- Tarayıcıda çalışır, sunucu yok, veri dışarı gitmez.

## Lisans

MIT — [LICENSE](LICENSE).
Yazan: **Hüseyin Karaoğlu** — Kritik Altyapı ve Veri Merkezi Yöneticisi · 20+ yıl BT altyapı; 2018'den beri test ve devreye alma.
