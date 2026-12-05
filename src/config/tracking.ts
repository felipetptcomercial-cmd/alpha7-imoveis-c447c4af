// IDs de rastreamento e verificação. ÚNICO lugar para editar.
// Enquanto um campo estiver vazio (""), nada daquela ferramenta é carregado no site.
export const TRACKING = {
  /** Meta (Facebook/Instagram) Pixel: só números, ex.: "123456789012345" */
  metaPixelId: "",
  /** Google Analytics 4: ID da métrica, ex.: "G-ABC123XYZ9" */
  ga4MeasurementId: "",
  /**
   * Google Search Console (opção "Tag HTML"): cole só o valor de content,
   * ex.: de <meta name="google-site-verification" content="abc123" /> cole "abc123".
   */
  googleSiteVerification: "",
} as const;
