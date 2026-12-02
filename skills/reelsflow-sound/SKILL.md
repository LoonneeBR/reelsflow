---
name: reelsflow-sound
description: Trilha e efeitos sonoros sintetizados em código (sem direitos autorais) para vídeos curtos: pad, batida crescente, whooshes nos cortes, riser, impacto e sino no preço, com ducking sob a voz. Use em qualquer vídeo que precise de áudio de fundo.
---

# Trilha e efeitos

## Como usar
1. Defina em `script.json` → `music`: `bpm`, `sections` (nível de energia por trecho), `chords`, `arpFrom`, `riser`, `impact`, `bells`.
   Energia sobe por seção: abertura 0,3 → desenvolvimento 0,5–0,7 → solução 0,85 → oferta 1,0.
2. `node scripts/make-music.mjs` → `public/trilha.wav`; depois `"audio": {"music": "trilha.wav"}`.
3. O ducking já está em `Ad.jsx` (`duck`): 0,34 sob a voz, até 0,74 nas pausas.

## Mapeamento emoção → música
| Momento | Recurso |
|---|---|
| Provocação / tensão | pad menor (Am), bumbo suave, sem arpejo |
| Revolução / virada | acorde maior (F), entra hi-hat + arpejo |
| Solução / produto | acorde brilhante (C), energia 0,85 |
| Antes da oferta | riser 2–3 s + **impacto** grave exatamente na entrada da oferta |
| Preço | sino (E6 + B6) no instante do preço |
| Cortes | whoosh 0,5 s antes de cada corte |

## Qualidade
- Pico normalizado a 0,9 e `tanh` suave: não clipa. Fade-in 0,4 s e fade-out 1,8 s.
- A voz é a estrela: se a trilha “cobrir”, reduza `duck` (0,34 → 0,28) ou o nível das seções.
- Honestidade: o MP4 foi verificado por stream de áudio (AAC estéreo 48 kHz), **mas só o usuário ouve de fato** — peça para escutar.
- Quer música real? Use faixa licenciada (biblioteca da plataforma) e mantenha só whooshes/impactos gerados.
