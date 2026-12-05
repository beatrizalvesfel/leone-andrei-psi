# Leone Andrei — Landing Page

Landing page institucional do psicólogo e psicanalista Leone Andrei, implementada a partir do design no Figma.

## Stack

- React + TypeScript (Vite)
- Tailwind CSS v4
- Framer Motion
- Instagram Graph API (posts ao vivo)
- Deploy pronto para Vercel

## Desenvolvimento

```bash
npm install
cp .env.example .env
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Instagram (posts ao vivo)

A seção de Instagram chama `/api/instagram`, que busca os posts reais via **Instagram Graph API**.

### Pré-requisitos

1. Conta Instagram **Business** ou **Creator** (`@leoneandrei.psi`)
2. Conta vinculada a uma Página do Facebook
3. App no [Meta for Developers](https://developers.facebook.com)

### Configuração

1. No app Meta, ative o produto **Instagram** e gere um token de longa duração com a permissão `instagram_business_basic` (ou equivalente do seu app)
2. Copie `.env.example` para `.env` e preencha:

```env
INSTAGRAM_ACCESS_TOKEN=seu_token
INSTAGRAM_USER_ID=me
```

3. Na Vercel, adicione as mesmas variáveis em **Project Settings → Environment Variables**

> Sem o token, a seção mostra um estado de erro com link para o perfil. Com o token, os 3 posts mais recentes entram automaticamente.

## Deploy na Vercel

1. Publique o repositório no GitHub
2. Importe o projeto em [vercel.com/new](https://vercel.com/new)
3. Framework preset: **Vite**
4. Build command: `npm run build`
5. Output directory: `dist`
6. Configure `INSTAGRAM_ACCESS_TOKEN` (e opcionalmente `INSTAGRAM_USER_ID`)

## Outras configurações

Atualize o número do WhatsApp em `src/lib/constants.ts` (`WHATSAPP_URL`).
