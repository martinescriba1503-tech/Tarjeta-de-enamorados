/**
 * Configuración central de Tarjetas Febrero — Edición San Valentín 2027.
 * Preparado para uso directo o modalidad white-label para florerías,
 * chocolaterías, tiendas de regalos, peluches y desayunos sorpresa.
 */
window.SITE_CONFIG = {
  brandName: "Tarjetas Febrero",
  brandEdition: "San Valentín · 2027",
  brandTagline: "Experiencias digitales interactivas para acompañar cada detalle",
  copyright: "© 2027 Tarjetas Febrero. Experiencias digitales con intención.",
  contact: {
    whatsappNumber: "", // Ej: "51999999999" (sin + ni espacios)
    whatsappDefaultMsg: "Hola, me interesa implementar Tarjetas Febrero 2027 para mi negocio.",
    email: "hola@tarjetasfebrero.com",
    instagram: "https://www.instagram.com/",
    tiktok: "https://www.tiktok.com/"
  },
  // Estructura base lista para futura modalidad multi-negocio / white-label
  business: {
    enabled: false,
    name: "",
    tagline: "",
    logoUrl: "",
    primaryColor: "#b82d52",
    accentColor: "#d6a75e",
    storeUrl: ""
  },
  getWhatsappUrl(customMessage) {
    const msg = encodeURIComponent(customMessage || this.contact.whatsappDefaultMsg);
    const num = (this.contact.whatsappNumber || "").replace(/\D/g, "");
    return num ? `https://wa.me/${num}?text=${msg}` : `https://wa.me/?text=${msg}`;
  }
};
