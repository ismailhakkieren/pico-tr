# pico-tr

Pico.CSS için Türkçe form validation yardımcısı + hazır Türkçe arayüz örnekleri.

> Pico.CSS minimal classless bir CSS framework'üdür. Metin içermez, JS bileşeni yoktur. Bu paket Pico ile Türkçe arayüz kurmayı kolaylaştırır.

## Kurulum

```bash
npm install pico-tr
```

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@picocss/pico@2/css/pico.min.css">
<script src="pico-tr.js"></script>
<script>PicoTR.autoInit();</script>
```

## Ne yapar?

| Hedef | Yaptığı |
|---|---|
| `dialog [rel="prev"]`, `[aria-label="Close"]` | `aria-label="Kapat"` |
| `[aria-busy="true"]` (boşsa) | "Yükleniyor..." metni |
| Form HTML5 validation | Türkçe mesajlar |

## Hazır Türkçe Örnekler

`examples/index.html`:
- Form (Ad, E-posta, Şehir, Kabul kutusu)
- Türkçe karakterli tablo
- Native `<dialog>` (onay diyaloğu)

## Lisans

MIT © İsmail Hakkı Eren

---

# pico-tr (English)

Turkish helper for Pico.CSS — patches dialog close button `aria-label`s and translates HTML5 form validation. Includes ready-made Turkish UI examples.
