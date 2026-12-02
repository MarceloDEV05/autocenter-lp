const getSafeUrl = (value, allowedHosts) => {
    if (!value) return "";

    try {
        const url = new URL(value);
        const isAllowedProtocol = url.protocol === "https:";
        const isAllowedHost = allowedHosts.includes(url.hostname);

        return isAllowedProtocol && isAllowedHost ? url.toString() : "";
    } catch {
        return "";
    }
};

const rawWhatsAppNumber = import.meta.env.VITE_WHATSAPP_NUMBER?.replace(/\D/g, "") || "";

export const whatsappNumber = /^\d{8,15}$/.test(rawWhatsAppNumber)
    ? rawWhatsAppNumber
    : "";

export const whatsappUrl =
    getSafeUrl(import.meta.env.VITE_WHATSAPP_URL, ["wa.me", "api.whatsapp.com"]) ||
    (whatsappNumber ? `https://wa.me/${whatsappNumber}` : "");

export const createWhatsAppUrl = (message = "") => {
    if (!whatsappUrl) return "";

    const url = new URL(whatsappUrl);

    if (message) {
        url.searchParams.set("text", message);
    }

    return url.toString();
};

export const instagramUrl = getSafeUrl(import.meta.env.VITE_INSTAGRAM_URL, [
    "instagram.com",
    "www.instagram.com",
]);

const rawContactEmail = import.meta.env.VITE_CONTACT_EMAIL?.trim() || "";

export const contactEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawContactEmail)
    ? rawContactEmail
    : "";
