export interface Project {
  id: string;
  title: string;
  description: string;
  url: string;
  type: 'web' | 'mobile';
  platform?: 'android' | 'ios' | 'both';
  technologies?: string[];
}

export const webProjects: Project[] = [
  {
    id: 'swave',
    title: 'Swave',
    description: 'A modern web application platform',
    url: 'https://swave.ng/',
    type: 'web',
    technologies: ['Next.js', 'React', 'TypeScript'],
  },
  {
    id: 'ez-clothing',
    title: 'EZ Clothing',
    description: 'E-commerce platform for fashion and clothing',
    url: 'https://ez-clothing.netlify.app/',
    type: 'web',
    technologies: ['React', 'E-commerce'],
  },
  {
    id: 'crypto-net',
    title: 'Crypto Net',
    description: 'Cryptocurrency trading and investment platform',
    url: 'https://crpto-net.vercel.app/',
    type: 'web',
    technologies: ['Next.js', 'Crypto'],
  },
  {
    id: 'ez-foods',
    title: 'EZ Foods',
    description: 'Food delivery and restaurant platform',
    url: 'https://ez-foods.netlify.app/',
    type: 'web',
    technologies: ['React', 'Food Delivery'],
  },
  {
    id: 'crypto-haven',
    title: 'E-Crypto Haven',
    description: 'Cryptocurrency platform with trading and investment features',
    url: 'https://e-crypto-haven.netlify.app/',
    type: 'web',
    technologies: ['React', 'Crypto'],
  },
  {
    id: 'loan-portal',
    title: 'Ehiz Loan Portal',
    description: 'Loan management and application platform',
    url: 'https://ehiz-loan-portal.netlify.app/',
    type: 'web',
    technologies: ['React', 'Finance'],
  },
  {
    id: 'crypto-pedia',
    title: 'Crypto Pedia',
    description: 'Cryptocurrency information and education platform',
    url: 'https://crypto-pediaa.netlify.app/',
    type: 'web',
    technologies: ['React', 'Education'],
  },
  {
    id: 'movie-empire',
    title: 'Movie Empire',
    description: 'Movie streaming and information platform',
    url: 'https://movieempier.netlify.app/',
    type: 'web',
    technologies: ['React', 'Entertainment'],
  },
  {
    id: 'travel-ease',
    title: 'Travel Ease',
    description: 'Travel booking and planning platform',
    url: 'https://travel-ease.netlify.app/',
    type: 'web',
    technologies: ['React', 'Travel'],
  },
];

export const mobileProjects: Project[] = [
  {
    id: 'dome-android',
    title: 'Dome Mobile (Android)',
    description: 'Community-sourced apartment reviews and rental intelligence platform',
    url: 'https://play.google.com/store/apps/details?id=com.ehiz.domemobile&hl=en_GB',
    type: 'mobile',
    platform: 'android',
    technologies: ['React Native', 'Android'],
  },
  {
    id: 'dome-ios',
    title: 'Dome Mobile (iOS)',
    description: 'Community-sourced apartment reviews and rental intelligence platform',
    url: 'https://apps.apple.com/ng/app/dome-mobile/id6738274267',
    type: 'mobile',
    platform: 'ios',
    technologies: ['React Native', 'iOS'],
  },
  {
    id: 'mymtn-android',
    title: 'myMTN NG (Android)',
    description: 'MTN Nigeria self-service app for airtime, data, and lifestyle features',
    url: 'https://play.google.com/store/apps/details?id=ng.mtn.nextgen&hl=en_GB',
    type: 'mobile',
    platform: 'android',
    technologies: ['React Native', 'Android'],
  },
  {
    id: 'mymtn-ios',
    title: 'myMTN NG (iOS)',
    description: 'MTN Nigeria self-service app for airtime, data, and lifestyle features',
    url: 'https://apps.apple.com/ng/app/mymtn-ng/id1570860098',
    type: 'mobile',
    platform: 'ios',
    technologies: ['React Native', 'iOS'],
  },
  {
    id: 'swave-mobile',
    title: 'Swave Mobile',
    description: 'Mobile application for the Swave platform',
    url: 'https://play.google.com/store/apps/details?id=com.orj5.Swave&utm_source=emea_Med',
    type: 'mobile',
    platform: 'android',
    technologies: ['React Native', 'Android'],
  },
  {
    id: 'small-world',
    title: 'Small World',
    description: 'Small world is a social media messaging application',
    url: 'https://play.google.com/store/apps/details?id=com.smallworlddev.smallworld&hl=en_GB',
    type: 'mobile',
    platform: 'android',
    technologies: ['React Native', 'Android'],
  },
];

