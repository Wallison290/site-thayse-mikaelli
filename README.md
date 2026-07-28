# Site — Clínica de Estética Thayse Mikaelli

Landing page responsiva em Next.js, TypeScript e CSS custom, preparada para
publicação na Vercel.

## Pré-requisitos

- Node.js 22 ou superior
- npm

## Rodar localmente

```bash
npm install
npm run dev
```

Para validar a versão específica da Vercel:

```bash
npm run build:vercel
npm run start:vercel
```

Também estão disponíveis `npm run lint` e o build interno `npm run build`.

## Publicar na Vercel

1. Envie esta pasta para um repositório Git ou importe-a diretamente na Vercel.
2. A Vercel aplicará o arquivo `vercel.json` e executará `npm run build:vercel`.
3. Depois da publicação, configure `NEXT_PUBLIC_SITE_URL` com o domínio final.

Nenhuma chave secreta ou banco de dados é necessário.

## Onde alterar

- Conteúdo, tratamentos, CTAs e links: `app/page.tsx`
- Cores, tipografia, layout e responsividade: `app/globals.css`
- SEO, título, descrição e compartilhamento: `app/layout.tsx`
- Fotos: `public/assets/images/`
- Fonte: `public/assets/fonts/montserrat-variable.woff2`
- Ícone provisório: `public/favicon.svg`

## Imagens usadas

- `foto-hero.jpg`: retrato principal
- `foto-procedimento.png`: profissional realizando procedimento
- `foto-equipamento.png`: detalhe de tecnologia
- `foto-ambiente.png`: experiência e ambiente da clínica

Para futuras trocas, priorize imagens verticais com luz natural ou softbox,
temperatura de cor uniforme e sem filtros pesados.

## Revisão antes de publicar

- [ ] Inserir formação e registro profissional da Dra. Thayse
- [ ] Substituir o monograma provisório pela logo oficial
- [ ] Confirmar telefone, endereço e horários
- [ ] Definir `NEXT_PUBLIC_SITE_URL` com o domínio final
- [x] Zero promessa de resultado
- [x] Nota sobre variação de resultados
- [x] WhatsApp com mensagem e campanha por seção
- [x] `dataLayer` preparado para rastreamento
- [x] Botão flutuante apenas no celular
- [x] Mapa configurado com o endereço informado
- [x] Imagem de compartilhamento configurada

