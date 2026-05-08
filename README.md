# MVG Digital Account Recovery

Landing page premium para atendimento jurídico em recuperação de contas digitais, perfis invadidos, bloqueios em redes sociais, restrições em anúncios e saldos retidos em plataformas. O projeto foi criado com foco em clareza comercial, autoridade jurídica e conversão via WhatsApp.

## Visão Geral

A página apresenta uma experiência institucional para escritórios ou profissionais que atuam com direito digital. A estrutura guia o visitante desde a identificação do problema até a solicitação de uma avaliação jurídica, com mensagens direcionadas para diferentes tipos de caso.

## Principais Recursos

- Hero section com proposta de valor clara e visual premium.
- Bloco de seleção por plataforma com redirecionamento para WhatsApp.
- Cards para casos comuns, como conta invadida, perfil suspenso e saldo retido.
- Seção de processo com etapas do atendimento jurídico.
- FAQ com respostas objetivas para reduzir dúvidas antes do contato.
- Layout responsivo para desktop, tablet e mobile.
- Projeto estático, sem dependências de build.

## Tecnologias

- HTML5
- CSS3
- JavaScript
- Node.js apenas para servidor local de pré-visualização

## Estrutura do Projeto

```text
.
├── index.html
├── script.js
├── serve.mjs
└── styles.css
```

## Como Executar Localmente

Clone o repositório e acesse a pasta do projeto:

```bash
git clone <url-do-repositorio>
cd mvg-digital-account-recovery
```

Inicie o servidor local:

```bash
node serve.mjs
```

Depois acesse:

```text
http://127.0.0.1:4173/
```

Também é possível abrir o `index.html` diretamente no navegador, já que a página é estática.

## Personalização

Os links de WhatsApp estão no arquivo `index.html` e no redirecionamento dinâmico de plataformas em `script.js`. Para alterar o número, substitua o telefone configurado nos links:

```text
5517997011963
```

As cores, espaçamentos, tipografia e responsividade estão centralizados em `styles.css`, com variáveis CSS declaradas no seletor `:root`.

## Deploy

Por ser uma landing page estática, o projeto pode ser publicado em serviços como:

- GitHub Pages
- Netlify
- Vercel
- Cloudflare Pages
- Hospedagem tradicional com Apache ou Nginx

## Observação Jurídica

O conteúdo da página deve ser revisado por responsável jurídico antes da publicação. A comunicação evita promessa de resultado e posiciona o atendimento como avaliação individual de viabilidade, urgência e documentação.

## Licença

Uso interno ou privado. Defina uma licença pública antes de distribuir ou reutilizar o projeto em outros contextos.
