// Utility function to get country flag emoji from ISO code
// Converts ISO 3166-1 alpha-2 codes (e.g., 'LB', 'US') to flag emojis

export const getCountryFlag = (countryISO) => {
  if (!countryISO || typeof countryISO !== 'string') {
    return '';
  }

  const code = countryISO.toUpperCase();
  
  // Convert ISO code to flag emoji
  // Each flag emoji is made of two regional indicator symbols
  // A = U+1F1E6, B = U+1F1E7, ..., Z = U+1F1FF
  const base = 0x1F1E6; // Regional Indicator Symbol Letter A
  
  try {
    const firstChar = code.charCodeAt(0) - 65; // A=0, B=1, etc.
    const secondChar = code.charCodeAt(1) - 65;
    
    if (firstChar < 0 || firstChar > 25 || secondChar < 0 || secondChar > 25) {
      return '';
    }
    
    const firstEmoji = String.fromCodePoint(base + firstChar);
    const secondEmoji = String.fromCodePoint(base + secondChar);
    
    return firstEmoji + secondEmoji;
  } catch (error) {
    console.warn('Error generating flag emoji:', error);
    return '';
  }
};

// Alternative: Pre-defined common flags for better compatibility
export const getCountryFlagSimple = (countryISO) => {
  if (!countryISO || typeof countryISO !== 'string') {
    return '';
  }

  const code = countryISO.toUpperCase();
  
  // Common country flags mapping
  const flagMap = {
    'LB': '🇱🇧', // Lebanon
    'US': '🇺🇸', // United States
    'GB': '🇬🇧', // United Kingdom
    'IN': '🇮🇳', // India
    'CA': '🇨🇦', // Canada
    'AU': '🇦🇺', // Australia
    'DE': '🇩🇪', // Germany
    'FR': '🇫🇷', // France
    'IT': '🇮🇹', // Italy
    'ES': '🇪🇸', // Spain
    'BR': '🇧🇷', // Brazil
    'MX': '🇲🇽', // Mexico
    'JP': '🇯🇵', // Japan
    'CN': '🇨🇳', // China
    'KR': '🇰🇷', // South Korea
    'RU': '🇷🇺', // Russia
    'SA': '🇸🇦', // Saudi Arabia
    'AE': '🇦🇪', // UAE
    'EG': '🇪🇬', // Egypt
    'ZA': '🇿🇦', // South Africa
    'NG': '🇳🇬', // Nigeria
    'KE': '🇰🇪', // Kenya
    'AR': '🇦🇷', // Argentina
    'CL': '🇨🇱', // Chile
    'CO': '🇨🇴', // Colombia
    'PE': '🇵🇪', // Peru
    'ID': '🇮🇩', // Indonesia
    'MY': '🇲🇾', // Malaysia
    'SG': '🇸🇬', // Singapore
    'TH': '🇹🇭', // Thailand
    'VN': '🇻🇳', // Vietnam
    'PH': '🇵🇭', // Philippines
    'PK': '🇵🇰', // Pakistan
    'BD': '🇧🇩', // Bangladesh
    'TR': '🇹🇷', // Turkey
    'IL': '🇮🇱', // Israel
    'JO': '🇯🇴', // Jordan
    'IQ': '🇮🇶', // Iraq
    'KW': '🇰🇼', // Kuwait
    'QA': '🇶🇦', // Qatar
    'OM': '🇴🇲', // Oman
    'BH': '🇧🇭', // Bahrain
    'YE': '🇾🇪', // Yemen
    'PL': '🇵🇱', // Poland
    'NL': '🇳🇱', // Netherlands
    'BE': '🇧🇪', // Belgium
    'CH': '🇨🇭', // Switzerland
    'AT': '🇦🇹', // Austria
    'SE': '🇸🇪', // Sweden
    'NO': '🇳🇴', // Norway
    'DK': '🇩🇰', // Denmark
    'FI': '🇫🇮', // Finland
    'IE': '🇮🇪', // Ireland
    'PT': '🇵🇹', // Portugal
    'GR': '🇬🇷', // Greece
    'CZ': '🇨🇿', // Czech Republic
    'HU': '🇭🇺', // Hungary
    'RO': '🇷🇴', // Romania
    'BG': '🇧🇬', // Bulgaria
    'HR': '🇭🇷', // Croatia
    'RS': '🇷🇸', // Serbia
    'UA': '🇺🇦', // Ukraine
    'BY': '🇧🇾', // Belarus
    'KZ': '🇰🇿', // Kazakhstan
    'UZ': '🇺🇿', // Uzbekistan
    'NZ': '🇳🇿', // New Zealand
    'FJ': '🇫🇯', // Fiji
    'GH': '🇬🇭', // Ghana
    'ET': '🇪🇹', // Ethiopia
    'TZ': '🇹🇿', // Tanzania
    'UG': '🇺🇬', // Uganda
    'MA': '🇲🇦', // Morocco
    'DZ': '🇩🇿', // Algeria
    'TN': '🇹🇳', // Tunisia
    'LY': '🇱🇾', // Libya
    'SD': '🇸🇩', // Sudan
  };

  return flagMap[code] || getCountryFlag(code); // Fallback to emoji generation
};

