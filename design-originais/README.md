# Originais de design (não publicados)

Esta pasta fica fora de `public/` e **não é enviada para o site** (o Vite só publica `public/`).

## alta-resolucao/

Versões em resolução maior de duas imagens do site. O site usa as versões
reduzidas (lado maior de 2200 px) que estão em `public/assets/`.

| Arquivo | Dimensões | Versão usada no site |
|---|---|---|
| `03181-original.jpg` | 2307 × 4096 (JPEG) | `public/assets/03181` (1239 × 2200) |
| `24554-original.png` | 2896 × 4096 (PNG) | `public/assets/24554` (1555 × 2200) |

Os demais arquivos que estavam duplicados na raiz eram idênticos pixel a pixel
às versões de `public/assets/` e foram removidos.

## png-anteriores/

Cópia dos PNGs que o site usava antes da conversão para WebP (commit de otimização).
Cada arquivo `png-anteriores/XXXXX.png` corresponde a `public/assets/XXXXX.webp`.

- **q90**: WebP com perdas, qualidade 90, alpha 100, sharp YUV (fotos e mockups).
- **sem perdas**: WebP lossless (logotipos, gráficos, paletas, wireframes, telas de interface,
  infográficos e páginas de revista com texto pequeno). Pixels visíveis idênticos ao PNG.

Dimensões, proporções e transparência preservadas em todos os arquivos. Total: 117.4 MB → 22.5 MB.

| Arquivo | Dimensões | Modo | PNG | WebP | PSNR |
|---|---|---|---|---|---|
| 03181 | 1239×2200 | q90 | 2628 KB | 183 KB | 44.6 dB |
| 05abe | 128×128 | sem perdas | 2 KB | 1 KB | idêntico |
| 05e09 | 1414×2000 | sem perdas | 1092 KB | 725 KB | idêntico |
| 0ca1d | 1081×1350 | sem perdas | 84 KB | 27 KB | idêntico |
| 0f0b2 | 2200×1650 | q90 | 1369 KB | 658 KB | 34.7 dB |
| 0fc81 | 1650×2200 | q90 | 4297 KB | 320 KB | 43.6 dB |
| 1362e | 960×1280 | q90 | 1169 KB | 171 KB | 44.3 dB |
| 154f1 | 1050×600 | sem perdas | 125 KB | 59 KB | idêntico |
| 17a9f | 1440×1024 | sem perdas | 479 KB | 306 KB | idêntico |
| 1e1be | 1082×1082 | sem perdas | 122 KB | 59 KB | idêntico |
| 1eca0 | 1082×1082 | sem perdas | 534 KB | 337 KB | idêntico |
| 24554 | 1555×2200 | q90 | 3679 KB | 331 KB | 41.0 dB |
| 25473 | 1083×1082 | sem perdas | 474 KB | 291 KB | idêntico |
| 254d7 | 2200×1467 | q90 | 2786 KB | 74 KB | 47.2 dB |
| 2992b | 1065×557 | sem perdas | 4 KB | 0 KB | idêntico |
| 32db6 | 1920×1280 | q90 | 2295 KB | 108 KB | 45.6 dB |
| 385d9 | 2200×1650 | q90 | 3122 KB | 58 KB | 47.3 dB |
| 38b81 | 1239×2200 | q90 | 2706 KB | 190 KB | 44.2 dB |
| 3b8dc | 1275×1804 | q90 | 4047 KB | 356 KB | 40.2 dB |
| 3cb55 | 1804×1353 | q90 | 3653 KB | 291 KB | 37.4 dB |
| 3fe7d | 2200×1238 | q90 | 1182 KB | 627 KB | 38.5 dB |
| 424d7 | 2200×1467 | q90 | 3754 KB | 336 KB | 43.1 dB |
| 44bb4 | 1082×1082 | sem perdas | 39 KB | 9 KB | idêntico |
| 4c44b | 2200×1026 | q90 | 3550 KB | 357 KB | 40.5 dB |
| 4e8f9 | 1016×2200 | sem perdas | 697 KB | 443 KB | idêntico |
| 4ec2e | 1081×1081 | sem perdas | 49 KB | 22 KB | idêntico |
| 4f0e1 | 1140×775 | sem perdas | 32 KB | 9 KB | idêntico |
| 4f41d | 1920×1280 | q90 | 2097 KB | 79 KB | 46.1 dB |
| 514ee | 1440×1024 | sem perdas | 753 KB | 468 KB | idêntico |
| 51a04 | 2200×1650 | q90 | 856 KB | 66 KB | 50.1 dB |
| 58928 | 596×843 | sem perdas | 127 KB | 69 KB | idêntico |
| 58eea | 842×1191 | sem perdas | 218 KB | 124 KB | idêntico |
| 59ad4 | 1081×1351 | sem perdas | 81 KB | 26 KB | idêntico |
| 61987 | 2200×1540 | q90 | 1834 KB | 1269 KB | 33.8 dB |
| 622c8 | 1938×1938 | sem perdas | 72 KB | 19 KB | idêntico |
| 656f4 | 1299×867 | sem perdas | 243 KB | 120 KB | idêntico |
| 661ea | 2200×1238 | q90 | 3036 KB | 266 KB | 44.0 dB |
| 67123 | 1303×2200 | sem perdas | 1355 KB | 843 KB | idêntico |
| 683c4 | 595×842 | sem perdas | 959 KB | 772 KB | idêntico |
| 692f3 | 393×852 | sem perdas | 43 KB | 24 KB | idêntico |
| 6e660 | 1500×1125 | sem perdas | 316 KB | 172 KB | idêntico |
| 712dc | 1080×1920 | sem perdas | 86 KB | 25 KB | idêntico |
| 73d7d | 2200×1467 | q90 | 4817 KB | 626 KB | 41.3 dB |
| 7a0eb | 521×330 | sem perdas | 15 KB | 5 KB | idêntico |
| 892c0 | 839×2200 | sem perdas | 821 KB | 335 KB | idêntico |
| 8ca8c | 1920×1280 | q90 | 3498 KB | 457 KB | 41.7 dB |
| 8fd76 | 1868×816 | sem perdas | 181 KB | 66 KB | idêntico |
| 93bb3 | 2008×816 | sem perdas | 189 KB | 71 KB | idêntico |
| 9641a | 537×861 | q90 | 250 KB | 54 KB | 41.6 dB |
| 97628 | 2200×1650 | q90 | 937 KB | 71 KB | 50.0 dB |
| 9d367 | 2200×1238 | q90 | 3347 KB | 289 KB | 42.7 dB |
| a0e65 | 1804×1353 | q90 | 4464 KB | 505 KB | 40.7 dB |
| a11e4 | 1272×891 | sem perdas | 2319 KB | 1481 KB | idêntico |
| a82ec | 2200×1540 | q90 | 2992 KB | 86 KB | 46.9 dB |
| ac958 | 2200×1650 | q90 | 3488 KB | 61 KB | 45.9 dB |
| b1eaf | 1440×2055 | sem perdas | 1006 KB | 611 KB | idêntico |
| b7aee | 1280×720 | q90 | 980 KB | 135 KB | 44.3 dB |
| ba246 | 2200×1467 | q90 | 4491 KB | 421 KB | 42.0 dB |
| bc68e | 2200×1446 | q90 | 3329 KB | 348 KB | 40.6 dB |
| c03ad | 1414×2000 | sem perdas | 1750 KB | 1107 KB | idêntico |
| ca0cb | 1440×1024 | sem perdas | 447 KB | 268 KB | idêntico |
| cd4bc | 1081×1081 | sem perdas | 61 KB | 30 KB | idêntico |
| d03df | 1237×2200 | q90 | 3053 KB | 264 KB | 43.2 dB |
| d27e7 | 2200×1467 | q90 | 3712 KB | 221 KB | 43.9 dB |
| d3e33 | 1081×1350 | sem perdas | 370 KB | 232 KB | idêntico |
| dac1f | 596×843 | sem perdas | 132 KB | 76 KB | idêntico |
| dc143 | 1272×878 | sem perdas | 1956 KB | 1385 KB | idêntico |
| e2181 | 1804×1353 | q90 | 4446 KB | 457 KB | 41.3 dB |
| e3e87 | 1272×902 | sem perdas | 2438 KB | 1706 KB | idêntico |
| e5ab6 | 1237×2200 | q90 | 4061 KB | 563 KB | 42.2 dB |
| e5c22 | 1392×772 | sem perdas | 31 KB | 9 KB | idêntico |
| ec14e | 186×186 | sem perdas | 4 KB | 1 KB | idêntico |
| f205d | 1080×1080 | q90 | 340 KB | 52 KB | 47.2 dB |
| f3b91 | 2200×1467 | q90 | 4238 KB | 333 KB | 41.9 dB |
| ff1aa | 556×204 | sem perdas | 7 KB | 3 KB | idêntico |
| ffac0 | 314×314 | sem perdas | 17 KB | 6 KB | idêntico |
| fff8c | 393×852 | sem perdas | 38 KB | 17 KB | idêntico |
