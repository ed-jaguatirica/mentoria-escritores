/**
 * Bookxpress — configuração de analytics e captura de leads
 * ---------------------------------------------------------
 * Preencha os IDs abaixo para ativar as integrações em produção.
 * Campos vazios são ignorados: o site continua a funcionar
 * (o diagnóstico grava o resultado em localStorage).
 *
 * Como obter cada valor:
 * - GA4_MEASUREMENT_ID  → Google Analytics 4 (formato G-XXXXXXXX)
 * - META_PIXEL_ID       → Meta / Facebook Pixel (somente números)
 * - HUBSPOT_PORTAL_ID   → HubSpot → Definições → Conta (portal ID)
 * - HUBSPOT_FORM_GUID   → HubSpot → Marketing → Formulários → GUID do form
 * - WEBHOOK_URL         → endpoint HTTPS próprio (POST JSON)
 *
 * Não commite chaves secretas neste ficheiro. A API pública de
 * formulários do HubSpot (v3) não exige token no browser.
 */
window.BX_CONFIG = {
  GA4_MEASUREMENT_ID: "",
  META_PIXEL_ID: "",
  HUBSPOT_PORTAL_ID: "",
  HUBSPOT_FORM_GUID: "",
  WEBHOOK_URL: "",
  CONTACT_EMAIL: "contato@bookxpress.com.br"
};
