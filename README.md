# Alpha7 Imoveis

Crie o site "Alpha7 Imóveis" (pt-BR, mobile-first), uma imobiliária de São Paulo que revende apartamentos novos de construtoras, com foco em Minha Casa Minha Vida. Objetivo: vitrine de empreendimentos + captação de leads via WhatsApp. Use o stack padrão (TanStack Start com SSR) e o Lovable Cloud como backend.

## Identidade
- Marca: "Alpha7 Imóveis — CRECI 046346-J" (o CRECI aparece sempre junto ao nome, no cabeçalho e no rodapé).
- Identidade visual própria, moderna e confiável: azul-marinho profundo como cor principal, âmbar/dourado quente como destaque, fundo claro. Tokens de cor centralizados para troca posterior. Não copie cores, tipografia ou textos de MRV ou Plano&Plano; a inspiração é só de estrutura (hero com busca, cards de empreendimento, botão de WhatsApp).
- Logo provisório em texto ("ALPHA7 imóveis"); deixe fácil trocar por imagem.
- Um único arquivo de configuração do site (src/config/site.ts) com: WHATSAPP_NUMBER (placeholder "5511999999999"), nome, CRECI, Instagram (https://www.instagram.com/alpha7.imoveis), razão social/CNPJ/endereço (placeholders "A DEFINIR").

## Regras de conteúdo (obrigatórias)
- NUNCA exibir nem armazenar preço, valor de avaliação, renda mínima por empreendimento, estoque ou contatos de construtoras.
- Sem logos de construtoras; apenas o nome em texto.
- Sem download de book/PDF.

## Banco de dados
- construtoras: id, nome, slug, autorizacao_status (texto), created_at. Semear: Graal, Plano&Plano, MRV.
- empreendimentos: id (uuid imutável), slug (único, nunca regenerado), construtora_id, nome, zona (enum: Zona Leste, Zona Oeste, Zona Sul, Zona Norte, Centro, Grande SP), bairro, cidade, endereco, tipologias (jsonb: lista de {dorms, area_m2, descricao}), dorms_min, dorms_max, vagas (texto curto), status_obra (enum: Lançamento, Em obras, Pronto para morar), previsao_entrega (date, opcional), programa (enum: MCMV, HIS, Outro), lazer (text[]), texto_legal, registro_incorporacao, capa_url, og_image_url, galeria (text[]), fonte_mes (texto, ex. "11/2026"), ativo (bool), indisponivel (bool), is_demo (bool), created_at, updated_at.
- leads: id, nome, telefone (normalizado +55), email (opcional), empreendimento_id (opcional), codigo_ref (ex. "A7-3F9K"), mensagem, utm_source, utm_medium, utm_campaign, fbclid, gclid, landing_path, referrer, aceite_privacidade (bool), optin_marketing (bool), status (enum: novo, contatado, em_atendimento, descartado; default novo), responsavel, contatado_em, created_at.
- eventos: id, tipo (ex. "whatsapp_click"), empreendimento_id (opcional), utm_source, utm_medium, utm_campaign, landing_path, created_at.
- Semear 6 empreendimentos de DEMONSTRAÇÃO (is_demo=true, ativo=true) com nomes claramente fictícios ("Residencial Exemplo Penha" etc.), distribuídos entre zonas e as 3 construtoras, com imagens placeholder neutras geradas (sem fotos de terceiros). Eles serão apagados quando os dados reais forem carregados.

## Segurança (crítico)
- RLS ligado em todas as tabelas.
- leads e eventos: NENHUMA policy para anon nem authenticated. Só funções de servidor (service role) escrevem. Nunca use .insert().select() a partir do cliente.
- empreendimentos e construtoras: leitura pública somente de linhas com ativo=true ou indisponivel=true; nenhuma escrita pública.
- Sem login, sem cadastro, sem área /admin, sem papéis. Desative o cadastro público de usuários.

## Rotas
1. "/" — Home que já é a listagem:
   - Hero: "Descubra o apartamento que cabe no seu momento" com seletor rápido de 3 toques (região; dormitórios; faixa de renda familiar OPCIONAL com opções genéricas "até R$ 3.200", "R$ 3.200 a 5.000", "R$ 5.000 a 9.600", "acima de R$ 9.600", "prefiro não informar") e botão "Falar com um consultor no WhatsApp" que abre wa.me com mensagem pré-preenchida contendo essas escolhas. A faixa de renda vai SÓ na mensagem; não é gravada.
   - Chips de filtro (zona, dormitórios, status da obra, construtora) filtrando a grade em memória.
   - Cards: capa, selo de status, bairro e zona, nome, dormitórios e metragem, construtora, botão "Consultar condições". Sem preço.
   - Bloco "Por que comprar com a Alpha7": mesmas condições da construtora, atendimento sem custo para o comprador, comparamos várias construtoras, CRECI 046346-J.
   - Bloco Minha Casa Minha Vida (como funciona: subsídio, FGTS, entrada facilitada; "sujeito a análise de crédito e enquadramento no programa").
   - Bloco "Não achou o que procura? Temos mais opções em todas as regiões de SP" com o formulário de lead.
   - Seção Sobre e Contato; rodapé com CRECI, Instagram, link de Privacidade e aviso: "A Alpha7 Imóveis é uma imobiliária parceira independente. Este não é o site oficial das construtoras. Imagens meramente ilustrativas. Informações sujeitas a alteração e disponibilidade."
2. "/imoveis/$slug" — página do empreendimento: galeria leve, ficha técnica (zona, bairro, endereço com link para o Google Maps, tipologias, vagas, status, "previsão de entrega da incorporadora"), lazer, plantas/tipologias, CTA de WhatsApp fixo no rodapé no mobile, formulário, texto legal + registro de incorporação, e a linha "Informações de {fonte_mes}, sujeitas a disponibilidade". Se indisponivel=true: mostrar faixa "Indisponível no momento — veja opções parecidas na região", listar similares da mesma zona, manter o CTA e usar noindex. Nunca 404 para slug existente.
3. "/privacidade" — política de privacidade (LGPD): quais dados coletamos, finalidade (atender a solicitação), compartilhamento com construtora e correspondente de crédito para o atendimento, retenção, direitos do titular e canal de contato (placeholders da config).

## SSR, compartilhamento e SEO
- Dados de empreendimentos carregados no loader/server function da rota (não em useEffect no cliente).
- head() por rota com title, description, canonical e og:title, og:description, og:url, og:image ABSOLUTOS; na página do empreendimento, derivados dos dados dele (og_image_url, senão capa_url). O HTML servido sem JavaScript precisa conter essas tags — é assim que o preview do link aparece no WhatsApp.
- Sitemap simples e robots.

## Captação de leads
- CTA principal em todo o site: WhatsApp em um toque, por link real <a href="https://wa.me/..."> com mensagem pré-preenchida citando o empreendimento (quando houver) e um código curto de referência. Botão flutuante de WhatsApp em todas as páginas.
- Cada clique em WhatsApp registra um evento "whatsapp_click" por função de servidor, em segundo plano (navigator.sendBeacon ou fetch keepalive), sem atrasar nem bloquear a navegação.
- Formulário secundário ("Prefiro que me liguem" / "Receber plantas e condições no WhatsApp"): nome, WhatsApp (máscara e validação de DDD brasileiro, 10–11 dígitos), e-mail opcional; texto "Ao enviar, você concorda com a Política de Privacidade" e checkbox OPCIONAL e separado "Quero receber ofertas da Alpha7".
- O envio chama uma função de servidor submit-lead que: valida e normaliza o telefone; aplica honeypot e tempo mínimo de preenchimento; deduplica (mesmo telefone + empreendimento em 24h); grava UTM/fbclid/gclid/landing_path/referrer; gera codigo_ref; e envia e-mail de notificação para os endereços da variável LEAD_NOTIFY_EMAILS (lista separada por vírgula) com nome, empreendimento, origem e link wa.me/<telefone do lead>. Se o envio de e-mail exigir configuração, deixe implementado e me diga exatamente o que falta.
- Capture UTM, fbclid e gclid na primeira página visitada e persista na sessão até o envio.
- Após enviar: tela de sucesso com link real <a href> "Continuar no WhatsApp" (nunca window.open depois de await). O link deve aparecer mesmo se a gravação falhar, e o botão deve bloquear duplo envio.

Ao terminar, liste o que ficou pendente de configuração.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://alpha7-imoveis.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/59dc9087-59b3-40ac-8901-75d87eba2b8e).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
