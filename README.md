# 🎬 reelsFlow

**Uma fábrica de vídeos curtos verticais para o Claude Code.**
Você descreve o vídeo; o Claude escreve o roteiro, gera a narração (ElevenLabs), anima as cenas em código (Remotion),
coloca legendas karaokê, compõe a trilha, confere quadro a quadro e entrega o MP4 pronto para Reels, TikTok, Shorts ou anúncio.

```
roteiro ──► voz (ElevenLabs) ──► linha do tempo ──► cenas animadas (Remotion) ──► legendas ──► trilha ──► QA ──► MP4
```

- **Sem banco de imagens e sem música licenciada:** tudo é desenhado e sintetizado em código, sem direitos autorais de terceiros.
- **Sincronizado com a fala:** preço, CTA e cortes entram na palavra certa da narração, não em segundos “chutados”.
- **Marca trocável em uma linha:** 5 paletas prontas (ou a sua), aplicadas a todas as cenas.
- **Aprende com os seus erros:** cada problema resolvido vai para um log pessoal que o Claude consulta antes de agir.

---

## Sumário

1. [O que vem no pacote](#o-que-vem-no-pacote)
2. [Requisitos](#requisitos)
3. [Instalação](#instalação)
4. [Primeiro vídeo em 5 passos](#primeiro-vídeo-em-5-passos)
5. [As 12 skills](#as-12-skills)
6. [Personalizar a marca (cores e fontes)](#personalizar-a-marca-cores-e-fontes)
7. [Comandos úteis](#comandos-úteis)
8. [Log de erros (o seu troubleshooting)](#log-de-erros-o-seu-troubleshooting)
9. [Custos, limites e honestidade](#custos-limites-e-honestidade)
10. [Problemas comuns](#problemas-comuns)
11. [Aviso legal](#aviso-legal)

---

## O que vem no pacote

```
reelsFlow/
├─ skills/                    ← as 12 skills do Claude Code (maestro + uma por etapa)
├─ templates/remotion-base/   ← projeto Remotion pronto, copiado para cada vídeo novo
│  ├─ src/fx.jsx              ← tokens da marca, fundo, título, legendas, flashes de corte
│  ├─ src/kit.jsx             ← componentes: Glow, Chip, Counter, CtaButton, Confetti, PhoneFrame, BookCover…
│  ├─ src/timeline.js         ← lê script.json e gera palavras, blocos de legenda e âncoras wt('palavra')
│  ├─ src/Ad.jsx              ← composição de exemplo (substitua pelas suas cenas)
│  ├─ script.json             ← fonte única do tempo: falas, cenas, cortes e trilha
│  └─ scripts/                ← render.mjs, stills.mjs, detect-pauses.mjs, make-music.mjs
├─ scripts/
│  ├─ install-skills.ps1      ← instala as skills em ~/.claude/skills
│  ├─ new-project.mjs         ← cria um projeto de vídeo a partir do template
│  ├─ apply-brand.mjs         ← CLAUDE.md (bloco BRAND) → src/brand.json
│  └─ log-error.mjs           ← busca/registra erros no seu memory/ERRORS.md
├─ CLAUDE.md                  ← marca, padrões do projeto, fluxo e regra de erros
└─ memory/ERRORS.template.md  ← modelo vazio do log de erros (o seu começa daqui)
```

## Requisitos

| Item | Para quê |
|---|---|
| [Claude Code](https://claude.com/claude-code) | roda as skills |
| Node.js 18+ | Remotion e scripts |
| Internet na primeira vez | `npm install` e download do Chrome headless do Remotion |
| Conector **ElevenLabs** no Claude | narração (usa créditos da sua conta ElevenLabs) |
| Windows, macOS ou Linux | testado no Windows 10; os scripts `.mjs` são multiplataforma |

> Não precisa instalar ffmpeg à parte: os scripts usam o `npx remotion ffmpeg` que vem com o Remotion.

## Instalação

**1. Baixe o repositório**

```bash
git clone https://github.com/LoonneeBR/reelsflow.git reelsFlow
cd reelsFlow
```

**2. Instale as skills**

Windows (PowerShell):
```powershell
powershell -ExecutionPolicy Bypass -File scripts/install-skills.ps1
# só para um projeto:  -Project C:/dev/meu-projeto
# sobrescrever versão antiga:  -Force
```

macOS / Linux:
```bash
mkdir -p ~/.claude/skills && cp -R skills/* ~/.claude/skills/
```

**3. Confira:** abra o Claude Code e digite `/reelsflow` — a skill deve aparecer na lista.

**4. Conecte o ElevenLabs** em *claude.ai → Configurações → Conectores* (sem ele, o resto funciona, mas sem voz).

## Primeiro vídeo em 5 passos

```bash
# 1) crie o projeto (no Windows use uma pasta CURTA, ex.: C:/dev/meu-video — veja "Problemas comuns")
node scripts/new-project.mjs C:/dev/meu-video --install

# 2) entre na pasta e abra o Claude Code
cd C:/dev/meu-video
claude
```

3. (Opcional) Escolha a paleta em `CLAUDE.md` → `PRESET_ATIVO`.
4. Peça ao Claude, por exemplo:
   > `/reelsflow crie um anúncio de 40 s para o meu curso de fotografia com celular, R$ 47, público iniciante, tom animado`
5. O Claude faz as perguntas que faltarem, segue o pipeline e entrega `entrega/video.mp4`, com um resumo do que foi conferido e do que você ainda precisa verificar (por exemplo, ouvir o áudio).

## As 12 skills

O maestro `/reelsflow` chama as demais na ordem. Também dá para usar qualquer uma isoladamente.

| # | Skill | O que faz | Saída |
|---|---|---|---|
| ★ | `reelsflow` | Maestro: descoberta mínima, pipeline completo, regras de ouro | MP4 + resumo |
| 1 | `reelsflow-brief` | Roteiro enxuto com gancho, orçamento de palavras (~2,5 palavras/s), mapa de cenas, ganchos A/B | roteiro `spoken` × `display` |
| 2 | `reelsflow-voiceover` | Escolhe a voz pt-BR, ajusta pronúncia, gera **uma** vez, baixa o MP3 | `public/narracao.mp3` |
| 3 | `reelsflow-timeline` | Detecta pausas, distribui palavras, define cenas, cortes e âncoras | `script.json` |
| 4 | `reelsflow-visuals` | Cenas animadas em SVG/CSS: gráficos, globo, celular, capa 3D, contadores, confete | `src/*.jsx` |
| 5 | `reelsflow-captions` | Legendas karaokê palavra a palavra na zona segura | legendas no vídeo |
| 6 | `reelsflow-sound` | Trilha sintetizada: pad, batida, whooshes, riser, impacto, sino no preço, ducking | `public/trilha.wav` |
| 7 | `reelsflow-qa-render` | Stills por cena, checklist visual, render H.264, verificação do MP4 | `out/video.mp4` |
| 8 | `reelsflow-variants-export` | Variações de gancho, formatos 1:1/4:5/16:9, `.srt`, texto do anúncio | arquivos em `entrega/` |
| — | `reelsflow-ad-compliance` | Riscos de política (Meta/TikTok/YouTube), marcas de terceiros, promessas, LGPD | ok / atenção / bloqueador |
| — | `reelsflow-brand` | Aplica paleta e fontes, cria presets, usa Google Fonts | `src/brand.json` |
| — | `reelsflow-error-log` | Consulta e registra erros para não repetir | `memory/ERRORS.md` |

### Regras de ouro do motor

- **Ancorar tudo na narração** (`wt('palavra')`), nunca em segundos fixos.
- **Nenhuma cena parada por mais de ~2 s:** sempre entra um elemento novo.
- **Ver antes de declarar pronto:** stills por cena antes do render final.
- **Uma geração de voz por vez** (`generations_count: 1`): repetir a chamada cobra de novo.
- **Zona segura 1080×1920:** nada importante em y < 220 ou y > 1545; legendas entre y 1345 e 1545.

## Personalizar a marca (cores e fontes)

Toda a identidade sai de um único bloco no `CLAUDE.md` do projeto. As cenas leem **só** `src/brand.json`, gerado a partir dele.

```text
PRESET_ATIVO: neon-space      ← troque aqui
```

| Preset | Visual |
|---|---|
| `neon-space` | escuro, ciano/violeta/âmbar, com estrelas |
| `clean-light` | claro, azul |
| `sunset-warm` | escuro quente, laranja/rosa |
| `corporate-blue` | azul profundo e branco |
| `mint-fresh` | claro, verde menta |

Quer só ajustar algumas cores? Preencha o bloco `custom` (campo `null` = usa o do preset). Depois:

```bash
node scripts/apply-brand.mjs CLAUDE.md src/brand.json
```

Fontes do Google (Montserrat, Poppins…): veja `skills/reelsflow-brand/SKILL.md`. Regras de contraste e papéis de cada cor também estão lá.

## Comandos úteis

Dentro de um projeto criado com `new-project.mjs`:

| Comando | O que faz |
|---|---|
| `npm run brand` | regenera `src/brand.json` a partir do `CLAUDE.md` |
| `npm run pauses -- public/narracao.mp3` | lista os trechos de fala para o `script.json` |
| `npm run music` | gera `public/trilha.wav` a partir de `script.json → music` |
| `npm run studio` | abre o Remotion Studio para pré-visualizar |
| `npm run qa` | renderiza quadros-chave em `out/qa/` |
| `npm run render` | render final em `out/video.mp4` (CRF 18) |

## Log de erros (o seu troubleshooting)

O reelsFlow foi pensado para **ficar mais rápido a cada vídeo que você faz**. Para isso, cada pessoa mantém o próprio
`memory/ERRORS.md`: ele começa vazio (a partir de `memory/ERRORS.template.md`) e cresce com as **suas** sessões.
O arquivo é pessoal e não é versionado (está no `.gitignore`).

**Como o ciclo funciona**

1. **Antes de começar** um vídeo, o Claude lê o seu `ERRORS.md`.
2. **Algo falhou?** Ele busca o sintoma no log antes de investigar. Se achar, aplica a correção registrada e conta mais uma ocorrência.
3. **Erro novo resolvido?** Registra na hora: sintoma, causa, correção, prevenção e minutos perdidos.
4. **Repetiu 2 vezes?** Vira item de checklist na skill correspondente e a entrada é marcada como `promovido`.
5. **A cada ~10 vídeos,** ordene por `ocorrências × tempo perdido`: os maiores viram automação (script ou template).

```bash
node scripts/log-error.mjs --search "ENOENT"          # procurar
node scripts/log-error.mjs --hit E-001                 # o erro voltou a acontecer
node scripts/log-error.mjs --promote E-001             # virou regra numa skill
node scripts/log-error.mjs --title "..." --symptom "..." --cause "..." --fix "..." --prevent "..." --tags remotion --minutes 10
```

**Nunca** registre tokens, URLs assinadas ou dados pessoais no log.

## Custos, limites e honestidade

- **Voz:** cerca de 700 créditos ElevenLabs para ~47 s de narração (referência, pode variar). Trocar de voz ou de take = nova cobrança; o Claude pergunta antes.
- **Tempo de render:** ~5–6 min para 48 s em CPU comum.
- **Sincronia das legendas:** ~±0,1 s quando os tempos vêm da detecção de pausas.
- **Som:** o Claude não ouve. Ele confere que o áudio existe no MP4, mas **você** precisa escutar antes de publicar.
- **Políticas de anúncio** não são testáveis localmente; a skill de compliance reduz o risco, mas não garante aprovação.

## Problemas comuns

| Sintoma | Solução |
|---|---|
| `Failed to launch the browser process` / `ENOENT` no Windows | Caminho longo demais (limite de 260 caracteres). Use pasta curta e renderize sempre via `scripts/render.mjs`, que copia o Chrome para `~/rf-chrome`. |
| Emoji vira quadrado no vídeo | O Chrome headless não tem fonte de emoji confiável. Use formas SVG. |
| Brilho vira um disco sólido | Use `<Glow/>` (radialGradient), nunca círculo com `opacity`. |
| Legenda estoura a largura | Blocos ≤ 3 palavras e ≤ 18 caracteres — já tratado em `timeline.js`. |
| Voz pronuncia errado marcas e siglas | Escreva o texto falado como se pronuncia e mantenha o texto correto na legenda (`spoken` × `display`). |

## Aviso legal

- A skill de compliance é uma **checagem prática, não parecer jurídico**. Confirme as políticas nas páginas oficiais das plataformas antes de investir em tráfego.
- Não use logos, telas oficiais ou nomes de terceiros como se fossem seus; cite marcas só como referência, com aviso de não afiliação.
- Não prometa ganhos garantidos. Use dados de exemplo fictícios e identificados como tais.
- Se o seu vídeo ou página coletar dados pessoais, siga a LGPD (política de privacidade e canal de contato).

---

Licença [MIT](LICENSE). Feito com Claude Code + Remotion + ElevenLabs. Sugestões e correções são bem-vindas via [issues](https://github.com/LoonneeBR/reelsflow/issues) e *pull requests*.
