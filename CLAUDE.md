# CLAUDE.md — Projetos de criação de vídeo (reelsFlow)

> Copie este arquivo para a raiz de cada projeto de vídeo (ou deixe em `~/.claude/` para valer em todos).
> **Você só precisa editar a seção 1 (marca) e, se quiser, a seção 2 (padrões).** O resto é o método.

---

## 1. MARCA — escolha suas cores e fontes aqui

Mude **apenas** a linha `PRESET_ATIVO` para trocar o visual inteiro, ou preencha `custom` no JSON para sobrescrever
valores específicos (campo `null` = usa o do preset). Depois rode `node scripts/apply-brand.mjs` (o Claude faz isso sozinho
ao iniciar um vídeo): ele gera `src/brand.json`, que é o único lugar de onde o código lê cores e fontes.

PRESET_ATIVO: neon-space

Presets disponíveis: `neon-space` (escuro, ciano/violeta/âmbar), `clean-light` (claro, azul),
`sunset-warm` (escuro quente, laranja/rosa), `corporate-blue` (azul profundo e branco), `mint-fresh` (claro, verde menta).

<!-- BRAND:START -->
```json
{
  "presets": {
    "neon-space": {
      "colors": { "bg": "#050816", "bgSoft": "#0b1230", "text": "#e8eeff", "dim": "#aab6dc", "primary": "#38e8c6", "secondary": "#8b7bff", "accent": "#ffb454", "danger": "#ff6b7d", "info": "#4aa3ff", "card": "rgba(10,16,40,0.78)", "border": "rgba(140,160,255,0.25)", "onPrimary": "#04101f" },
      "fonts": { "display": "\"Segoe UI\", system-ui, Arial, sans-serif", "body": "\"Segoe UI\", system-ui, Arial, sans-serif", "mono": "Consolas, ui-monospace, monospace" },
      "style": { "radius": 28, "headlineWeight": 900, "uppercaseHeadlines": true, "stars": true }
    },
    "clean-light": {
      "colors": { "bg": "#f6f8ff", "bgSoft": "#e9eefc", "text": "#0f1a3d", "dim": "#516088", "primary": "#2563eb", "secondary": "#7c3aed", "accent": "#f59e0b", "danger": "#e11d48", "info": "#0ea5e9", "card": "rgba(255,255,255,0.85)", "border": "rgba(15,26,61,0.15)", "onPrimary": "#ffffff" },
      "fonts": { "display": "\"Segoe UI\", system-ui, Arial, sans-serif", "body": "\"Segoe UI\", system-ui, Arial, sans-serif", "mono": "Consolas, monospace" },
      "style": { "radius": 24, "headlineWeight": 800, "uppercaseHeadlines": false, "stars": false }
    },
    "sunset-warm": {
      "colors": { "bg": "#12060f", "bgSoft": "#241024", "text": "#fff3ec", "dim": "#d6b3b3", "primary": "#ff8a3d", "secondary": "#ff4f8b", "accent": "#ffd166", "danger": "#ff3b5c", "info": "#7aa2ff", "card": "rgba(36,16,36,0.8)", "border": "rgba(255,160,120,0.25)", "onPrimary": "#1a0a05" },
      "fonts": { "display": "\"Trebuchet MS\", \"Segoe UI\", Arial, sans-serif", "body": "\"Segoe UI\", Arial, sans-serif", "mono": "Consolas, monospace" },
      "style": { "radius": 30, "headlineWeight": 900, "uppercaseHeadlines": true, "stars": true }
    },
    "corporate-blue": {
      "colors": { "bg": "#06122b", "bgSoft": "#0c1f47", "text": "#ffffff", "dim": "#a9bbe0", "primary": "#3b82f6", "secondary": "#22d3ee", "accent": "#facc15", "danger": "#f87171", "info": "#60a5fa", "card": "rgba(12,31,71,0.85)", "border": "rgba(96,165,250,0.3)", "onPrimary": "#ffffff" },
      "fonts": { "display": "\"Segoe UI Semibold\", \"Segoe UI\", Arial, sans-serif", "body": "\"Segoe UI\", Arial, sans-serif", "mono": "Consolas, monospace" },
      "style": { "radius": 16, "headlineWeight": 800, "uppercaseHeadlines": false, "stars": false }
    },
    "mint-fresh": {
      "colors": { "bg": "#f1fbf7", "bgSoft": "#ddf5ea", "text": "#0b2a22", "dim": "#4c6d62", "primary": "#10b981", "secondary": "#06b6d4", "accent": "#f97316", "danger": "#ef4444", "info": "#3b82f6", "card": "rgba(255,255,255,0.88)", "border": "rgba(11,42,34,0.14)", "onPrimary": "#032118" },
      "fonts": { "display": "\"Trebuchet MS\", \"Segoe UI\", Arial, sans-serif", "body": "\"Segoe UI\", Arial, sans-serif", "mono": "Consolas, monospace" },
      "style": { "radius": 26, "headlineWeight": 800, "uppercaseHeadlines": false, "stars": false }
    }
  },
  "custom": {
    "colors": { "bg": null, "text": null, "primary": null, "secondary": null, "accent": null },
    "fonts": { "display": null, "body": null, "mono": null, "googleFamily": null },
    "style": { "uppercaseHeadlines": null }
  }
}
```
<!-- BRAND:END -->

**Fontes:** as fontes acima são do sistema (funcionam no render desta máquina). Para uma fonte do Google
(ex.: Montserrat, Poppins), preencha `custom.fonts.googleFamily` e siga `skills/reelsflow-brand/SKILL.md` (usa `@remotion/google-fonts`).
**Nunca** use emoji no vídeo (o navegador do render não tem fonte de emoji confiável): use formas SVG.

---

## 2. PADRÕES DO PROJETO (edite se quiser)

| Item | Padrão |
|---|---|
| Formato | 9:16, 1080×1920, 30 fps, H.264 + AAC, CRF 18 |
| Duração alvo | 30–50 s (≈ 2,5 palavras/s de narração; 100–125 palavras) |
| Zona segura | topo 220 px e base 380 px livres de elementos importantes; legendas entre y 1345 e 1545 |
| Narração | ElevenLabs, `generations_count: 1`, `eleven_v4`, voz pt-BR escolhida por tom do briefing |
| Legendas | karaokê, ≤ 18 caracteres e ≤ 3 palavras por bloco, palavra falada em `accent` |
| Trilha | sintetizada em código (sem direitos autorais), com ducking sob a voz |
| Aviso legal | rodapé obrigatório quando citar marca de terceiros (ver `reelsflow-ad-compliance`) |
| Idioma | português do Brasil |

---

## 3. FLUXO OBRIGATÓRIO (use a skill `/reelsflow`)

1. **Ler `memory/ERRORS.md`** antes de qualquer coisa (regra da seção 4).
2. `reelsflow-brief` → roteiro enxuto + checagem de política de anúncio.
3. `reelsflow-voiceover` → narração (uma geração) + arquivo local.
4. `reelsflow-timeline` → pausas → segmentos → palavras → cortes (tudo em `script.json`).
5. `reelsflow-visuals` + `reelsflow-captions` → cenas no Remotion usando só `src/brand.json`.
6. `reelsflow-sound` → trilha e efeitos nos cortes.
7. `reelsflow-qa-render` → quadros de teste por cena, depois render final e verificação do MP4.
8. `reelsflow-variants-export` → variações de gancho, proporções, legendas `.srt`, texto do anúncio.

Não declare "pronto" sem ter olhado os quadros renderizados. Não declare testes que não rodou.

---

## 4. REGRA DE ERROS E TROUBLESHOOTING (obrigatória)

Objetivo: **nunca perder tempo com o mesmo erro duas vezes.**

1. **Antes de começar** um vídeo, leia `memory/ERRORS.md` (ou rode `node scripts/log-error.mjs --search "<termo>"`).
2. **Ao acontecer um erro**, primeiro procure no log pelo sintoma. Se existir, aplique a correção registrada e incremente a ocorrência
   (`node scripts/log-error.mjs --hit E-007`).
3. **Se o erro é novo e você o resolveu**, registre imediatamente (não no fim): 
   `node scripts/log-error.mjs --title "..." --symptom "..." --cause "..." --fix "..." --prevent "..." --tags remotion,windows --minutes 12`
4. **Erro que ocorre 2+ vezes** vira item de checklist na skill correspondente (você atualiza a skill e marca a entrada como `promovido`).
5. Registre também **decisões que evitaram erro** (ex.: "usar `generations_count: 1` evita cobrança dobrada").
6. Nunca grave segredos, URLs assinadas ou dados pessoais no log.

Formato de cada entrada está em `skills/reelsflow-error-log/SKILL.md`.

---

## 5. REGRAS GERAIS DE CÓDIGO (Remotion)

- Cores e fontes **só** via `src/brand.json` (importado em `src/fx.jsx`). Proibido hex solto nas cenas.
- Toda animação é função do tempo (`frame / fps`); sem `setTimeout`, sem CSS transitions/animations.
- Eventos de cena ancorados em **palavras da narração** (`wt('palavra')`), nunca em segundos "chutados".
- Glow = `radialGradient`, nunca círculo com `opacity` (vira disco opaco).
- Texto com gradiente: `background-clip: text` em `inline-block`; sombra via `filter: drop-shadow` no pai.
- Comente a intenção de blocos não óbvios; centralize tokens; não crie arquivos desnecessários.
- Preserve o que já foi aprovado pelo usuário; mudanças pontuais, com re-render só dos quadros afetados.
- Segurança/privacidade: sem dados pessoais reais em exemplos; use valores fictícios identificados.
