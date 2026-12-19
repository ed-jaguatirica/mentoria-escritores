# Mentoria para Escritores — Bookxpress

Site estático da mentoria (GitHub Pages) em [treinamento.bookxpress.com.br](https://treinamento.bookxpress.com.br/).

## Publicar (GitHub Pages)

1. Settings → Pages → Source: branch `main` (ou a branch de produção), pasta `/ (root)`.
2. O ficheiro `CNAME` já aponta para `treinamento.bookxpress.com.br`. **Não o altere.**
3. Ative **Enforce HTTPS** em Settings → Pages, depois do DNS estar verde. Sem HTTPS, cookies de analytics e o checkout em páginas mistas ficam frágeis.
4. Confirme o DNS: registro `CNAME` do subdomínio `treinamento` para `ed-jaguatirica.github.io`.

## Analytics e captura de leads

Edite `config.js` na raiz (sem aspas extra, só o valor):

```js
window.BX_CONFIG = {
  GA4_MEASUREMENT_ID: "G-XXXXXXXX",     // Google Analytics 4
  META_PIXEL_ID: "1234567890",          // Meta Pixel
  HUBSPOT_PORTAL_ID: "12345678",        // HubSpot portal ID
  HUBSPOT_FORM_GUID: "xxxxxxxx-xxxx-...", // GUID do formulário
  WEBHOOK_URL: "https://seu-endpoint/leads",
  CONTACT_EMAIL: "contato@bookxpress.com.br"
};
```

- Campos vazios são ignorados. O diagnóstico continua a funcionar e grava o resultado em `localStorage` (`bx_scorecard_result`).
- Com `HUBSPOT_PORTAL_ID` + `HUBSPOT_FORM_GUID`, o scorecard envia o lead **uma vez**, na tela de captura, pela [API pública de formulários v3](https://developers.hubspot.com/docs/api/marketing/forms) (`firstname`, `email`, `message` com o diagnóstico). O `fetch` usa `keepalive: true` para o POST não ser cancelado se a pessoa abrir o checkout. Crie no HubSpot um form com esses campos.
- Com `WEBHOOK_URL`, é feito o mesmo POST único (JSON) com: `name`, `email`, `lgpd_consent`, `score_total`, `score_d1`…`score_d5`, `profile`, `book_stage`, `goal`, `obstacle`, `recommended_plan`, `utm_*`.
- O WhatsApp opcional, depois do resultado, grava só em `localStorage` — não reenvia o lead ao HubSpot nem ao webhook.
- Eventos (`dataLayer` / `gtag` / `fbq`, quando existirem): `scorecard_start`, `scorecard_step`, `scorecard_complete`, `generate_lead`, `begin_checkout`.

## Páginas

| URL | Conteúdo |
| --- | --- |
| `/` | Landing da mentoria |
| `/diagnostico/` | Índice de Prontidão Editorial (scorecard) |
| `/privacidade/` | Política de Privacidade (LGPD) |
| `/termos/` | Termos de Uso |

Checkouts Hotmart (não alterar):

- Introdução à Escrita — `pay.hotmart.com/B105160601M`
- Caminho da Escrita — `pay.hotmart.com/S106644804O`
- Do Manuscrito ao Leitor — `pay.hotmart.com/E107566959A?off=wtcrungx`

## Desenvolvimento local

```bash
python3 -m http.server 8080
# abrir http://127.0.0.1:8080/
```
