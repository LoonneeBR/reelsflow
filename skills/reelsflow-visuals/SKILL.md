---
name: reelsflow-visuals
description: Cria as cenas animadas de vídeos verticais no Remotion (SVG/CSS) sem depender de stock: gráficos, globo, celular com app, capa 3D, contadores, confete, CTA. Use para qualquer assunto, seguindo marca e zona segura.
---

# Cenas animadas (motion graphics em código)

Por que código e não stock: identidade 100% da marca, sem licença, sem busca de imagens, animação sincronizada à voz.

## Regras de layout (1080×1920)
- **Zona segura:** nada importante em y < 220 (topo) nem y > 1545 (base). **Legendas** ocupam y 1345–1545 → conteúdo e botão ≤ y 1330.
- Título em tela: y 200–520 (3 linhas × ~88 px). Faixa de visuais: y 640–1340 (`<Stage>` do `kit.jsx`).
- Elementos com `scale()`: topo visual = `top + H/2 − H·scale/2`. Calcule antes de posicionar rótulos.

## Vocabulário de cenas (receitas testadas — ver `src/kit.jsx`)
| Ideia | Receita |
|---|---|
| “A maioria x quem vê antes” | multidão de pontos cinza + ponto de cor com feixe de luz subindo até uma estrela |
| Terras/campo | linhas convergindo ao horizonte + sol com `radialGradient` + sulcos rolando |
| Commodities/ouro | barras isométricas (3 polígonos) com pop `back()` escalonado |
| Mercado/ações/cripto | candles determinísticos (`rnd`) crescendo + média móvel; moeda girando com `scaleX(cos)` |
| Internet/rede | globo em SVG (elipses + nós projetados) com ondas de pulso |
| Vídeo/YouTube (genérico) | cartão com play e contador de visualizações |
| Portal/virada | 3 anéis crescendo + flash; ícones orbitando |
| Produto digital | `BookCover` 3D em CSS girando; chips orbitando nas palavras-chave |
| App/ferramenta | `PhoneFrame` com “digitando prompt → app aparece → total contando” |
| Oferta | `Counter`, preço gigante com gradiente, `CtaButton` pulsando, `Confetti` no preço |

## Boas práticas
- Tokens só de `brand.json` (`C.primary`, `C.accent`…); fontes de `FONT/MONO`. Hex solto é bug.
- **Glow = `radialGradient`** (`<Glow/>`). Círculo com `opacity` vira disco sólido.
- **Sem emoji** (render sem fonte de emoji): use SVG (✓ vira círculo + “✓” texto simples, setas “→” funcionam).
- Animação = função de `T`; `easeOut`, `back`, `prog(t, início, duração)`; aleatório com `rnd(seed)` (determinístico!). Nada de `Math.random`, `setTimeout`, CSS transitions.
- Cada cena: um visual dominante + título + 1–2 acentos. Densidade alta, mas sem competir com a legenda.
- Cortes: `Flashes` + `shakeScale` já cuidam do impacto; registre o instante em `script.json.cuts`.
- Texto longo no cartão/capa: ≤ 8 letras por palavra em fonte 100 px; senão reduza para 84 px.
- Mostrar o **produto real** quando possível (tela do app/tour); nunca logo/identidade de terceiros sem autorização.

Erros conhecidos: `memory/ERRORS.md` (tags `visuals`, `svg`, `layout`, `safe-zone`).
