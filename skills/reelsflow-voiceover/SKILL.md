---
name: reelsflow-voiceover
description: Gera a narração de vídeos com ElevenLabs (MCP) em português do Brasil, escolhe a voz, controla custo, baixa o MP3 e prepara pronúncia. Use sempre que um vídeo precisar de voz.
---

# Narração com ElevenLabs

## Ferramentas (carregue com ToolSearch se estiverem adiadas)
`creative_list_voices`, `creative_generate_speech`, `creative_get_flow_run_status`. (O conector “restrito” só faz voz/fala.)

## Passo a passo
1. **Escolher a voz:** `creative_list_voices` com `languages:["pt"]` e `use_cases:["advertisement","social_media"]`.
   Pegue o tom do briefing: autoridade/cinema → voz grave e confiante; amiga/conversa → voz jovem e natural.
   `voice_id` só vem da lista ou do usuário. Diga ao usuário qual voz escolheu.
2. **Texto falado (`spoken`):** pontuação cria o ritmo (“.” pausa curta, parágrafo = pausa maior, “...” hesitação). 
   Pronúncia: escreva como se fala — marcas (“Clód”), siglas (“eme cê pê”), números e preços por extenso
   (“vinte e sete reais e noventa”). Legenda usa o texto `display` correto.
3. **Gerar uma vez:** `creative_generate_speech` com `model_id:"eleven_v4"`, `generations_count: 1` (o padrão é 2 → custo dobrado).
   Custo de referência: ~700 créditos para 47 s. **Nunca** chame de novo para “tentar outra vez” (cobra outra geração);
   se o usuário quiser outra voz/take, pergunte antes.
4. **Pegar o arquivo:** a chamada retorna na hora (assíncrona). Aguarde ~5 s e chame
   `creative_get_flow_run_status(flow_id, session_ids)`. A URL do MP3 vem em `media[].url` / `generations[].content_url`
   (assinada, expira em horas): baixe **imediatamente**: `curl -sS --fail -o public/narracao.mp3 "<url>"`. Não grave a URL em log/arquivos.
5. **Conferir:** duração (`npx remotion ffmpeg -i public/narracao.mp3` → “Duration”), cabe no alvo? Se passou >10%, enxugue o roteiro (nova geração só com ok do usuário).
6. Próxima etapa: `reelsflow-timeline` (detectar pausas).

## Dicas
- Sem timestamps de palavra? Use pausas (ffmpeg) em vez de transcrever (transcrição exige nó de áudio e cobra outra geração).
- Tags de emoção (`[whispering]`) só com `eleven_v4`; use com parcimônia em anúncio.
- Voz masculina grave funciona bem para provocação/tecnologia; feminina vibrante para varejo/lifestyle — teste A/B quando houver verba.
- Erros conhecidos: ver `memory/ERRORS.md` (tags `elevenlabs`).
