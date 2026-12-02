---
name: reelsflow-timeline
description: Cria o script.json com tempos de fala, cenas e cortes a partir do áudio da narração (detecção de pausas), distribuindo palavras para legendas e âncoras visuais. Use depois de gerar a voz e antes de animar.
---

# Linha do tempo guiada pela narração

`script.json` é a **fonte única do tempo**. Nada de segundos soltos no código das cenas.

## Passos
1. **Pausas:** `node scripts/detect-pauses.mjs public/narracao.mp3` → imprime trechos de fala `[início, fim, ""]`.
   Se o nº de trechos não bate com as frases do roteiro: `-28` dB acha mais pausas, `-38` dB menos. Junte/separe à mão.
2. **Texto exibido por trecho:** preencha o 3º item com o texto de legenda (`display`), na ordem da fala.
3. **Pesos:** palavras ditas por extenso (“27,90.” = “vinte e sete reais e noventa”) precisam de peso maior em `weights`
   (ex.: `"27,90.": 24`, `"MCP,": 9`) senão a legenda corre mais rápido que a voz.
4. **Cenas** (`scenes`): `{nome: [início, fim]}` cobrindo o vídeo todo, alinhadas a pausas de frase. Cortes (`cuts`) = início de cada cena
   e trocas de visual internas (flash + tremida + whoosh).
5. **Âncoras:** no código use `wt('palavra')` (texto limpo, sem acento/pontuação) para disparar eventos:
   `prog(T, wt('apenas') - 0.15, 0.5)`. O preço entra **quando a voz diz “por apenas”**, não antes nem 6 s depois.
6. **Duração:** `durationS` = duração do áudio + 1 s de respiro final.

## Mapa de tempo (revisão obrigatória)
- Nenhuma cena fica >2 s sem novo elemento (chip, contador, corte, zoom).
- Cada promessa falada tem **prova visual** no mesmo instante.
- Preço/CTA aparecem na palavra certa; botão ~0,6 s depois.
- Margem de sincronia esperada: ~0,1 s (palavras distribuídas por tamanho). Para exatidão, transcrição com timestamps (custa outra geração).

Erros conhecidos: `memory/ERRORS.md` (tags `timeline`, `audio`).
