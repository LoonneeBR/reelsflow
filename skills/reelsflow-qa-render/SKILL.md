---
name: reelsflow-qa-render
description: Controle de qualidade e render final de vídeos Remotion: stills por cena, checklist visual, render H.264 e verificação do MP4 (duração, resolução, áudio). Use antes de declarar qualquer vídeo pronto.
---

# QA e render

## 1. Stills antes do render (barato)
`node scripts/stills.mjs` → `out/qa/*.png` (meio de cada cena, logo após cada corte, último segundo).
**Abra as imagens** (Read) e confira o checklist. Corrija e renderize só os stills afetados: `node scripts/render.mjs still out/x.png --frame=N`.

### Checklist visual (por quadro)
- [ ] Nada importante em y<220 ou y>1545 · [ ] legenda não invade o conteúdo · [ ] nada cortado nas bordas (palavras longas na capa)
- [ ] Nenhum disco opaco/mancha (glow errado) · [ ] sem sobreposição de rótulos/chips/capa · [ ] contraste ok
- [ ] Título legível em 1 segundo · [ ] preço/CTA visíveis na hora certa e dentro da zona segura · [ ] aviso legal presente quando cita marca

## 2. Render final
`node scripts/render.mjs render out/video.mp4 --crf=18` (≈ 5–6 min para 48 s no PC testado; rode em background e aguarde o aviso — não faça polling).
O wrapper copia o Chrome para um caminho curto (evita o erro de caminho longo do Windows, MAX_PATH). Se travar: `node scripts/log-error.mjs --search "<mensagem>"`.

## 3. Verificação do arquivo
`npx remotion ffmpeg -i out/video.mp4` deve mostrar: 1080×1920, 30 fps, h264, áudio aac estéreo, duração = `durationS`.
Extraia 2–3 quadros do MP4 (`-ss 31 -frames:v 1`) e olhe: confirma que o arquivo final = o que você aprovou nos stills.

## 4. Entrega
Copie para `entrega/` e envie ao usuário. Relate com honestidade: **o que foi visto** (quadros), **o que não foi** (vídeo inteiro com som, aprovação nas plataformas, sincronia exata), e pontos de atenção.

## 5. Fechamento
Erros novos → `scripts/log-error.mjs`. Algo repetiu 2× → promova para a skill (`--promote`).
