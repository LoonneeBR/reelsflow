---
name: reelsflow-captions
description: Legendas karaokê palavra-a-palavra para vídeos verticais, na zona segura, sem estourar a tela; também exporta .srt. Use em qualquer vídeo com narração.
---

# Legendas

Implementação pronta: `Captions` em `src/fx.jsx`, blocos (`CHUNKS`) em `src/timeline.js`.

## Especificação
- Posição: caixa y 1345–1545, centralizada, alinhada à base. Fundo `C.card`, borda `C.border`.
- Bloco: **≤ 3 palavras e ≤ 18 caracteres**; quebra em pontuação. Fonte 62 px, peso 900, caixa alta.
- Palavra falada: cor `C.accent`, `scale(1.1)`, brilho; já ditas e próximas em `C.text`; futuras com 50% de opacidade.
- Margem entre palavras **16 px** (com scale 1.1, menos que isso as palavras grudam).
- Entrada: 0,12 s de fade + subida 18 px. Sem animação exagerada: a legenda é para ler.

## Checklist
- [ ] Nenhum bloco passa da largura (teste com a palavra mais longa)
- [ ] Texto da legenda ≠ texto falado quando há pronúncia especial (marca, sigla, preço)
- [ ] Contraste ok em fundo claro (preset `clean-light`/`mint-fresh`): sombra e `C.card` garantem leitura
- [ ] Nenhum elemento da cena invade y 1345–1545

## Exportar SRT (para plataformas que aceitam legenda própria)
Gere a partir de `CHUNKS`: índice, `HH:MM:SS,mmm --> HH:MM:SS,mmm`, texto do bloco. Veja `reelsflow-variants-export`.

Erros conhecidos: `memory/ERRORS.md` (tag `captions`).
