import ownerPortraitImg from '../assets/images/nagesh-andhale.jpg';
import aboutMilkCansImg from '../assets/images/nagesh-milk-cans.jpg';
import officialLogoImg from '../assets/images/mama-bhanje-logo-web.jpg';
import nightGothaImg from '../assets/images/night-gotha.jpg';
import gothaCinematicPosterImg from '../assets/images/gotha-cinematic-poster.jpg';
import gothaCinematicVideo from '../assets/videos/gotha-cinematic.mp4';

/**
 * CENTRALIZED BUSINESS & MEDIA CONFIGURATION
 * --------------------------------------------------------------------------
 * Official branding, owner details, address, contact channels, and media paths.
 */

export const businessConfig = {
  // Official Business Branding
  businessName: {
    mr: 'मामा भांजे',
    en: 'MAMA BHANJE'
  },
  businessNameMarathi: 'मामा भांजे',
  businessNameEnglish: 'MAMA BHANJE',
  logoTitle: {
    mr: 'मामा भांजे डेअरी',
    en: 'MAMA BHANJE'
  },
  businessCategory: {
    mr: 'म्हशीचा गोठा आणि दूध पुरवठा व्यवसाय',
    en: 'Buffalo Dairy Farm & Milk Supply'
  },
  businessTagline: {
    mr: 'आपला विश्वास, आमची परंपरा!',
    en: 'Your Trust, Our Tradition!'
  },

  // Owner Information
  ownerName: {
    mr: 'नागेश आंधळे',
    en: 'Nagesh Andhale'
  },
  ownerDisplayName: {
    mr: 'श्री. नागेश आंधळे',
    en: 'Mr. Nagesh Andhale'
  },

  // Complete Business Address
  address: {
    mr: 'मु. पो. पिंपळगाव टप्पा (आघव वस्ती), ता. पाथर्डी, जि. अहिल्यानगर, महाराष्ट्र - ४१४१०२.',
    en: 'At.Post. Pimpalgoan Tappa (Aghav Vasti), Tal. Pathardi, Dist. Ahilyanagar, Maharashtra - 414102, India.'
  },
  location: {
    mr: 'मु. पो. पिंपळगाव टप्पा (आघव वस्ती), ता. पाथर्डी, जि. अहिल्यानगर - ४१४१०२',
    en: 'At.Post. Pimpalgoan Tappa (Aghav Vasti), Tal Pathardi, Dist Ahilyanagar 414102'
  },
  shortLocation: {
    mr: 'पाथर्डी, जि. अहिल्यानगर, महाराष्ट्र',
    en: 'Pathardi, Dist. Ahilyanagar, Maharashtra'
  },
  heroLocation: {
    mr: 'पिंपळगाव टप्पा, पाथर्डी',
    en: 'Pimpalgoan Tappa, Pathardi'
  },

  // Centralized Contact & WhatsApp Configuration
  contact: {
    phone: '9527837815',
    displayPhone: '9527837815',
    telHref: 'tel:+919527837815',
    whatsapp: '919527837815',
    whatsappNumber: '919527837815',
    displayWhatsapp: '+91 9527837815',
    email: 'nageshandhale80@gmail.com',
    timings: {
      mr: '[सकाळी व संध्याकाळी दुग्ध पुरवठा वेळ येथे नमूद करा]',
      en: '[Morning & Evening supply hours to be added]'
    }
  },

  // Google Maps Configuration
  googleMaps: {
    latitude: 19.064418,
    longitude: 75.291,
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=19.064418%2C75.291000',
    embedUrl: 'https://www.google.com/maps?q=19.064418,75.291000&output=embed'
  },

  // SEO & Domain Placeholders
  seo: {
    canonicalUrl: 'https://example-dairy-business.in/',
    siteName: {
      mr: 'मामा भांजे',
      en: 'MAMA BHANJE'
    }
  },

  // Reusable Media Slot Configuration
  media: {
    logo: {
      src: officialLogoImg,
      alt: 'Mama Bhanje Dairy Official Logo'
    },
    hero: {
      type: 'image', // supports 'image' or 'video'
      src: null,
      poster: null
    },
    ownerPortrait: {
      src: ownerPortraitImg
    },
    aboutOwnerPhoto: {
      src: aboutMilkCansImg
    },
    wholesaleFeature: {
      src: null
    },
    farmEnvironment: [
      { id: 'buffalo-care', src: null },
      { id: 'buffalo-closeup', src: null },
      { id: 'farm-premises', src: null },
      { id: 'milk-collection', src: null },
      { id: 'daily-operations', src: null }
    ],
    gallery: [
      { id: 'main-gotha', src: null, aspect: 'aspect-[16/9]' },
      { id: 'buffalo-closeup', src: null, aspect: 'aspect-[4/3]' },
      { id: 'morning-gotha', src: null, aspect: 'aspect-[4/3]' },
      { id: 'night-gotha', src: nightGothaImg, aspect: 'aspect-[4/3]', fit: 'contain' },
      { id: 'daily-work', src: null, aspect: 'aspect-[4/3]' },
      { id: 'pendh-melnyacha-photo', src: null, aspect: 'aspect-[4/3]' }
    ],
    videos: [
      { id: 'video-360-gotha', src: null, poster: null },
      {
        id: 'video-cinematic-gotha',
        src: gothaCinematicVideo,
        poster: gothaCinematicPosterImg,
        duration: '0:35'
      },
      { id: 'video-milking', src: null, poster: null },
      { id: 'video-buffalo', src: null, poster: null },
      { id: 'video-fodder-feeding', src: null, poster: null },
      { id: 'video-pendh-melnyacha', src: null, poster: null },
      { id: 'video-gotha-cleaning', src: null, poster: null },
      { id: 'video-daily-activities', src: null, poster: null }
    ]
  }
};

/**
 * Generates a formatted WhatsApp URL using the centralized business number (+91).
 */
export function buildWhatsAppUrl(message) {
  const digits = String(businessConfig.contact.whatsappNumber || '').replace(/\D/g, '');
  if (!message) {
    return `https://wa.me/${digits}`;
  }
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${digits}?text=${encoded}`;
}
