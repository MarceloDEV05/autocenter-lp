export const contact = {
    whatsapp: import.meta.env.VITE_WHATSAPP_NUMBER,
    instagram: import.meta.env.VITE_INSTAGRAM_URL,
    email: import.meta.env.VITE_CONTACT_EMAIL,
}

export const createWhatsAppUrl = (message = "") => {
    const phone = contact.whatsapp?.replace(/\D/g, "")

    if (!phone) {
        return null
    }

    return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
}