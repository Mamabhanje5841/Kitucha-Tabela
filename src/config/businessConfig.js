import kittuImg from '../assets/images/kittu.jpg';
import kittuPreloaderImg from '../assets/images/kittu-preloader.jpg';
import ownerPortraitImg from '../assets/images/nagesh-andhale.jpg';
import aboutMilkCansImg from '../assets/images/nagesh-milk-cans.jpg';
import officialLogoImg from '../assets/images/kitucha-tabela-official-logo.jpg';
import nightGothaImg from '../assets/images/night-gotha.jpg';
import morningGothaImg from '../assets/images/morning-gotha.jpg';
import cleanGothaImg from '../assets/images/clean-gotha.jpg';
import wholesaleMilkCansImg from '../assets/images/wholesale-milk-cans.jpg';
import buffaloesHerdImg from '../assets/images/buffaloes-herd.jpg';
import buffaloCloseupImg from '../assets/images/buffalo-closeup.jpg';
import gothaCinematicPosterImg from '../assets/images/gotha-cinematic-poster.jpg';
import gothaCinematicVideo from '../assets/videos/gotha-cinematic.mp4';
import gotha360PosterImg from '../assets/images/gotha-360-poster.jpg';
import gotha360Video from '../assets/videos/gotha-360-tour.mp4';
import buffaloMilkingPosterImg from '../assets/images/buffalo-milking-poster.jpg';
import buffaloMilkingVideo from '../assets/videos/buffalo-milking.mp4';
import khurakPrepPosterImg from '../assets/images/khurak-preparation-poster.jpg';
import khurakPrepVideo from '../assets/videos/khurak-preparation.mp4';
import milkDeliveryPosterImg from '../assets/images/milk-can-delivery-poster.jpg';
import milkDeliveryVideo from '../assets/videos/milk-can-delivery.mp4';
import gothaCleaningPosterImg from '../assets/images/gotha-cleaning-poster.jpg';
import gothaCleaningVideo from '../assets/videos/gotha-cleaning-routine.mp4';
import buffaloDrinkingPosterImg from '../assets/images/buffalo-drinking-poster.jpg';
import buffaloDrinkingVideo from '../assets/videos/buffalo-drinking-water.mp4';
import charaKuttiPosterImg from '../assets/images/chara-kutti-poster.jpg';
import charaKuttiVideo from '../assets/videos/chara-kutti-making.mp4';

/**
 * CENTRALIZED BUSINESS & MEDIA CONFIGURATION
 * --------------------------------------------------------------------------
 * Official branding, owner details, address, contact channels, and media paths.
 */

export const businessConfig = {
  // Official Business Branding
  businessName: {
    mr: 'किट्टूचा तबेला',
    en: 'KITUCHA TABELA'
  },
  businessNameMarathi: 'किट्टूचा तबेला',
  businessNameEnglish: 'KITUCHA TABELA',
  logoTitle: {
    mr: 'किट्टूचा तबेला',
    en: 'KITUCHA TABELA'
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
    mr: 'मु. पो. पिंपळगाव टप्पा (आघाव वस्ती), ता. पाथर्डी, जि. अहिल्यानगर, महाराष्ट्र - ४१४१०२.',
    en: 'At.Post. Pimpalgoan Tappa (Aghav Vasti), Tal. Pathardi, Dist. Ahilyanagar, Maharashtra - 414102, India.'
  },
  location: {
    mr: 'मु. पो. पिंपळगाव टप्पा (आघाव वस्ती), ता. पाथर्डी, जि. अहिल्यानगर - ४१४१०२',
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
    email: 'nageshandhale80@gmail.com'
  },

  // Google Maps Configuration
  googleMaps: {
    latitude: 19.064418,
    longitude: 75.291,
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=19.064418%2C75.291000',
    embedUrl: 'https://www.google.com/maps?q=19.064418,75.291000&output=embed'
  },

  // SEO & Domain Configuration
  seo: {
    canonicalUrl: 'https://kitucha-tabela.vercel.app/',
    siteName: {
      mr: 'किट्टूचा तबेला',
      en: 'KITUCHA TABELA'
    }
  },

  // Reusable Media Slot Configuration
  media: {
    logo: {
      src: officialLogoImg,
      alt: 'Kitucha Tabela Official Logo'
    },
    preloader: {
      src: kittuPreloaderImg
    },
    hero: {
      type: 'image', // supports 'image' or 'video'
      src: kittuImg,
      poster: null
    },
    ownerPortrait: {
      src: ownerPortraitImg
    },
    aboutOwnerPhoto: {
      src: aboutMilkCansImg
    },
    wholesaleFeature: {
      src: wholesaleMilkCansImg
    },
    farmPhotos: [
      { id: 'photo-01-buffaloes', src: buffaloesHerdImg },
      { id: 'photo-02-closeup', src: buffaloCloseupImg },
      { id: 'photo-03-main-gotha', src: null },
      { id: 'photo-04-clean-gotha', src: cleanGothaImg },
      { id: 'photo-05-morning-gotha', src: morningGothaImg },
      { id: 'photo-06-night-gotha', src: nightGothaImg },
      { id: 'photo-07-milk-collection', src: null },
      { id: 'photo-08-pendh-work', src: null }
    ],
    videos: [
      {
        id: 'video-360-gotha',
        src: gotha360Video,
        poster: gotha360PosterImg,
        duration: '0:21',
        badge360: '360°'
      },
      {
        id: 'video-cinematic-gotha',
        src: gothaCinematicVideo,
        poster: gothaCinematicPosterImg,
        duration: '0:35'
      },
      {
        id: 'video-chara-kutti',
        src: charaKuttiVideo,
        poster: charaKuttiPosterImg,
        duration: '0:14'
      },
      {
        id: 'video-khurak-prep',
        src: khurakPrepVideo,
        poster: khurakPrepPosterImg,
        duration: '0:50'
      },
      {
        id: 'video-buffalo-water',
        src: buffaloDrinkingVideo,
        poster: buffaloDrinkingPosterImg,
        duration: '0:18'
      },
      {
        id: 'video-milking',
        src: buffaloMilkingVideo,
        poster: buffaloMilkingPosterImg,
        duration: '0:21'
      },
      {
        id: 'video-milk-delivery',
        src: milkDeliveryVideo,
        poster: milkDeliveryPosterImg,
        duration: '0:11'
      },
      {
        id: 'video-dung-cleaning',
        src: gothaCleaningVideo,
        poster: gothaCleaningPosterImg,
        duration: '0:11'
      }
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
