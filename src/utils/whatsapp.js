export const BUSINESS = {
  nameEn: 'Elyana Phone',
  nameAr: 'إليانا فون',
  cityEn: 'Duhok, Iraq',
  cityAr: 'دهوك، العراق',
  phoneDisplay: '+964 751 853 7192',
  phoneHref: 'tel:+9647518537192',
  whatsappNumber: '9647518537192',
  whatsappBase: 'https://wa.me/9647518537192',
  domain: 'www.elyanaphone.com',
  rating: 4.9,
  reviewsCount: 82,
  googleReviewsUrl: 'https://www.google.com/maps/search/?api=1&query=Elyana+Phone+Duhok+Iraq',
};

export function buildWhatsAppUrl(message) {
  const clean = message.trim();
  if (!clean) {
    return BUSINESS.whatsappBase;
  }
  return `${BUSINESS.whatsappBase}?text=${encodeURIComponent(clean)}`;
}

export function buildProblemMessage({ lang, problemLabel, brandLabel, modelNote }) {
  const trimmedModel = modelNote?.trim() ?? '';

  if (lang === 'ar') {
    const modelPart = trimmedModel ? ` (${trimmedModel})` : '';
    return `مرحباً إليانا فون، أحتاج مساعدة في إصلاح هاتفي.\nنوع المشكلة: ${problemLabel}\nالجهاز: ${brandLabel}${modelPart}\nممكن السعر والوقت المتوقع وموقع المحل؟`;
  }

  const modelPart = trimmedModel ? ` (${trimmedModel})` : '';
  return `Hello Elyana Phone, I need help repairing my phone.\nIssue: ${problemLabel}\nDevice: ${brandLabel}${modelPart}\nCould you share the price, estimated time, and shop location?`;
}

export function buildServiceMessage(lang, serviceTitle) {
  if (lang === 'ar') {
    return `مرحباً إليانا فون، أود الاستفسار عن سعر خدمة: ${serviceTitle}.`;
  }
  return `Hello Elyana Phone, I would like to ask the price for: ${serviceTitle}.`;
}

export function buildAccessoryMessage(lang, accessoryTitle) {
  if (lang === 'ar') {
    return `مرحباً إليانا فون، أود الاستفسار عن توفر وسعر: ${accessoryTitle}.`;
  }
  return `Hello Elyana Phone, I would like to ask availability and price for: ${accessoryTitle}.`;
}

export function formatPhoneDisplay(lang) {
  // Always keep phone numbers LTR readable even inside RTL paragraphs
  return lang === 'ar' ? `\u2066${BUSINESS.phoneDisplay}\u2069` : BUSINESS.phoneDisplay;
}
