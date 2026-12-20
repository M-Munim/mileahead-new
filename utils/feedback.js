// After-service feedback: shared text for the Feedback page, the order drawer
// and the customer's feedback page.

export const SOURCE_LABEL = { link: 'Feedback page', app: 'Customer app' };

/** "18 Dec, 3:40 PM" for a server date ("2026-12-18 15:40:00" or ISO). */
export function feedbackWhen(value) {
  if (!value) return '';
  const d = new Date(String(value).includes('T') ? value : String(value).replace(' ', 'T'));
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', hour12: true });
}

/** Suggested text for the WhatsApp message (the client can change it before sending to Meta). */
export const FEEDBACK_TEMPLATE_NAME = 'service_feedback';
export const feedbackTemplateBody = (googleUrl) =>
  [
    'Hi {{name}}, thank you for choosing Magic Track Car Wash & Auto Care. We hope you are happy with your car.',
    '',
    'Please leave us a review on Google. It helps us a lot:',
    googleUrl || 'https://maps.google.com/?cid=15035788683258627632',
    '',
    'Please also tell us how we did with the button below, so we can keep getting better.',
  ].join('\n');
export const FEEDBACK_BUTTON_TEXT = 'Rate our service';
// Meta needs an https link: the live dashboard when this one isn't on https (e.g. testing on localhost)
const LIVE_DASHBOARD = 'https://app-magic.milesahead.services';
export const feedbackButtonUrl = () => {
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  return `${origin.startsWith('https://') ? origin : LIVE_DASHBOARD}/rate/{{feedback}}`;
};

// The customer's feedback page: English and Arabic. The questions follow the
// client's survey (Dec 2026). Each question is 1-5 stars with its own words.
export const RATE_TEXT = {
  en: {
    dir: 'ltr',
    switchTo: 'العربية',
    title: () => 'Your Feedback Matters to Us!',
    hello: (name) => (name ? `Hi ${name},` : ''),
    intro: 'At Magic Track we value your trust and continuously strive to provide the best service. Your feedback helps us improve and serve you better.',
    order: 'Order',
    overall: 'How would you rate your overall experience with our services?',
    tapStar: 'Tap a star',
    quality: 'How satisfied are you with the cleanliness and finishing of your vehicle?',
    staff: "How would you rate our staff's friendliness and professionalism?",
    time: 'Were you satisfied with the time taken to complete your service?',
    liked: 'What did you like most about our service?',
    improve: 'What can we improve to make your next visit even better?',
    optional: '(optional)',
    send: 'Send feedback',
    sending: 'Sending…',
    pickStar: 'Please answer question 1 (tap a star).',
    thanks: 'Thank you for choosing Magic Track!',
    thanksHigh: 'We are happy you liked it. Would you share it on Google? It helps other customers find us.',
    thanksLow: 'We are sorry it was not perfect. Our team will look into it and may contact you.',
    alreadyRated: 'You already rated this visit. Thank you!',
    closing: 'Thank you for choosing Magic Track! Your feedback helps us grow, improve, and serve you better.',
    motto: 'Quality Is Our Commitment. Your Satisfaction Is Our Priority.',
    google: 'Review us on Google',
    yourRating: 'Your rating',
    invalid: 'This link is not valid any more.',
    offline: 'Could not load the page. Check your internet connection and try again.',
    contact: 'Questions? WhatsApp us on',
    // Words under the stars (1 → 5), the client's answers at the top end
    scale: {
      overall: ['Poor', 'Satisfactory', 'Good', 'Very Good', 'Excellent'],
      quality: ['Poor', 'Needs Improvement', 'Good', 'Satisfied', 'Very Satisfied'],
      staff: ['Poor', 'Satisfactory', 'Good', 'Very Good', 'Excellent'],
      time: ['Poor', 'Could Be Better', 'OK', 'Satisfied', 'Very Satisfied'],
    },
  },
  ar: {
    dir: 'rtl',
    switchTo: 'English',
    title: () => 'رأيك يهمنا!',
    hello: (name) => (name ? `مرحباً ${name}،` : ''),
    intro: 'في ماجيك تراك نقدّر ثقتك ونسعى دائماً لتقديم أفضل خدمة. رأيك يساعدنا على التحسن وخدمتك بشكل أفضل.',
    order: 'الطلب',
    overall: 'كيف تقيّم تجربتك العامة مع خدماتنا؟',
    tapStar: 'اضغط على نجمة',
    quality: 'ما مدى رضاك عن نظافة سيارتك وجودة التشطيب؟',
    staff: 'كيف تقيّم لطف فريق العمل واحترافيته؟',
    time: 'هل كنت راضياً عن الوقت المستغرق لإنجاز الخدمة؟',
    liked: 'ما أكثر ما أعجبك في خدمتنا؟',
    improve: 'ما الذي يمكننا تحسينه لتكون زيارتك القادمة أفضل؟',
    optional: '(اختياري)',
    send: 'إرسال التقييم',
    sending: 'جارٍ الإرسال…',
    pickStar: 'يرجى الإجابة على السؤال 1 (اضغط على نجمة).',
    thanks: 'شكراً لاختيارك ماجيك تراك!',
    thanksHigh: 'يسعدنا أن الخدمة أعجبتك. هل تشاركنا رأيك على Google؟ هذا يساعد العملاء الآخرين في العثور علينا.',
    thanksLow: 'نأسف لأن التجربة لم تكن مثالية. سيتابع فريقنا الأمر وقد يتواصل معك.',
    alreadyRated: 'لقد قيّمت هذه الزيارة من قبل. شكراً لك!',
    closing: 'شكراً لاختيارك ماجيك تراك! رأيك يساعدنا على النمو والتحسن وخدمتك بشكل أفضل.',
    motto: 'الجودة التزامنا، ورضاك أولويتنا.',
    google: 'قيّمنا على Google',
    yourRating: 'تقييمك',
    invalid: 'هذا الرابط لم يعد صالحاً.',
    offline: 'تعذر تحميل الصفحة. تحقق من اتصال الإنترنت وحاول مرة أخرى.',
    contact: 'لديك سؤال؟ راسلنا على واتساب',
    scale: {
      overall: ['ضعيف', 'مقبول', 'جيد', 'جيد جداً', 'ممتاز'],
      quality: ['ضعيف', 'يحتاج إلى تحسين', 'جيد', 'راضٍ', 'راضٍ جداً'],
      staff: ['ضعيف', 'مقبول', 'جيد', 'جيد جداً', 'ممتاز'],
      time: ['ضعيف', 'يمكن أن يكون أفضل', 'مقبول', 'راضٍ', 'راضٍ جداً'],
    },
  },
};

/**
 * The two open questions are saved together in the rating's comment (staff
 * read it on the Feedback page, the order and the job card), so no new
 * database columns are needed. Labels stay in English for the staff.
 */
export const LIKED_LABEL = 'Liked most';
export const IMPROVE_LABEL = 'To improve';
export function joinComment(liked, improve) {
  const a = String(liked || '').trim();
  const b = String(improve || '').trim();
  return [a && `${LIKED_LABEL}: ${a}`, b && `${IMPROVE_LABEL}: ${b}`].filter(Boolean).join('\n');
}

/** Short names of the three star questions, for the staff screens. */
export const QUESTION_SHORT = { quality: 'Cleanliness', staff: 'Staff', time: 'Time' };
