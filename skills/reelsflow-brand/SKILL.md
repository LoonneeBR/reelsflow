---
name: reelsflow-brand
description: Aplica a identidade visual (cores, fontes, estilo) de um projeto de vídeo a partir do bloco BRAND do CLAUDE.md, incluindo trocar de preset e usar fontes do Google. Use ao iniciar um vídeo ou quando o usuário pedir outro visual.
---

# Marca: cores e fontes

## Fonte da verdade
Bloco `BRAND` do `CLAUDE.md` (presets + `custom`) → `node scripts/apply-brand.mjs CLAUDE.md src/brand.json` → o código lê **só** `src/brand.json`.
Trocar visual = mudar `PRESET_ATIVO:` (ou preencher `custom`) e rodar o script. Presets: `neon-space`, `clean-light`, `sunset-warm`, `corporate-blue`, `mint-fresh`.

## Criar um preset novo
Copie um preset, ajuste: `bg, bgSoft, text, dim, primary, secondary, accent, danger, info, card, border, onPrimary`.
Regras de contraste: `text` sobre `bg` ≥ 7:1; `onPrimary` sobre `primary` ≥ 4,5:1; em fundo claro desligue `stars`.
Papéis: **primary** = ações/destaques frios; **secondary** = brilhos/profundidade; **accent** = palavra falada e preço; **danger** = queda/alerta.

## Fonte do Google (opcional)
1. `npm i @remotion/google-fonts`
2. Em `src/index.jsx` (topo): `import { loadFont } from '@remotion/google-fonts/Montserrat'; loadFont('normal', { weights: ['700','900'] });`
3. Preencha `custom.fonts.display` com `"Montserrat", sans-serif` e rode `apply-brand`. Teste um still (a fonte precisa baixar na hora do render: internet).
Fontes do sistema funcionam offline, mas variam por máquina — o render deve rodar na mesma máquina em que você aprovou os stills.

## Proibido
Hex solto nas cenas · emoji · fonte não carregada · logo de terceiros sem autorização.
