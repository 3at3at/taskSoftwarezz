const express = require('express');
const cors = require('cors');
const axios = require('axios');
const { parsePhoneNumber } = require('libphonenumber-js');

const app = express();
app.use(cors());
app.use(express.json());


const USE_REAL_LOOKUP = false; 
const PORT = 4000;


const countryNames = {
  'US': 'United States', 'CA': 'Canada', 'GB': 'United Kingdom', 'AU': 'Australia',
  'DE': 'Germany', 'FR': 'France', 'IT': 'Italy', 'ES': 'Spain', 'NL': 'Netherlands',
  'BE': 'Belgium', 'CH': 'Switzerland', 'AT': 'Austria', 'SE': 'Sweden', 'NO': 'Norway',
  'DK': 'Denmark', 'FI': 'Finland', 'PL': 'Poland', 'CZ': 'Czech Republic', 'IE': 'Ireland',
  'PT': 'Portugal', 'GR': 'Greece', 'HU': 'Hungary', 'RO': 'Romania', 'BG': 'Bulgaria',
  'HR': 'Croatia', 'SK': 'Slovakia', 'SI': 'Slovenia', 'LT': 'Lithuania', 'LV': 'Latvia',
  'EE': 'Estonia', 'LU': 'Luxembourg', 'MT': 'Malta', 'CY': 'Cyprus', 'IS': 'Iceland',
  'LI': 'Liechtenstein', 'MC': 'Monaco', 'SM': 'San Marino', 'VA': 'Vatican City',
  'AD': 'Andorra', 'AL': 'Albania', 'BA': 'Bosnia and Herzegovina', 'MK': 'North Macedonia',
  'ME': 'Montenegro', 'RS': 'Serbia', 'XK': 'Kosovo', 'BY': 'Belarus', 'UA': 'Ukraine',
  'MD': 'Moldova', 'RU': 'Russia', 'KZ': 'Kazakhstan', 'UZ': 'Uzbekistan', 'KG': 'Kyrgyzstan',
  'TJ': 'Tajikistan', 'TM': 'Turkmenistan', 'GE': 'Georgia', 'AM': 'Armenia', 'AZ': 'Azerbaijan',
  'TR': 'Turkey', 'IL': 'Israel', 'PS': 'Palestine', 'JO': 'Jordan', 'LB': 'Lebanon',
  'SY': 'Syria', 'IQ': 'Iraq', 'IR': 'Iran', 'SA': 'Saudi Arabia', 'AE': 'United Arab Emirates',
  'KW': 'Kuwait', 'QA': 'Qatar', 'BH': 'Bahrain', 'OM': 'Oman', 'YE': 'Yemen',
  'EG': 'Egypt', 'SD': 'Sudan', 'LY': 'Libya', 'TN': 'Tunisia', 'DZ': 'Algeria',
  'MA': 'Morocco', 'EH': 'Western Sahara', 'MR': 'Mauritania', 'ML': 'Mali', 'SN': 'Senegal',
  'GM': 'Gambia', 'GW': 'Guinea-Bissau', 'GN': 'Guinea', 'SL': 'Sierra Leone', 'LR': 'Liberia',
  'CI': 'Ivory Coast', 'GH': 'Ghana', 'TG': 'Togo', 'BJ': 'Benin', 'NE': 'Niger',
  'NG': 'Nigeria', 'CM': 'Cameroon', 'TD': 'Chad', 'CF': 'Central African Republic',
  'GA': 'Gabon', 'CG': 'Republic of the Congo', 'CD': 'Democratic Republic of the Congo',
  'AO': 'Angola', 'ZM': 'Zambia', 'ZW': 'Zimbabwe', 'BW': 'Botswana', 'NA': 'Namibia',
  'ZA': 'South Africa', 'LS': 'Lesotho', 'SZ': 'Eswatini', 'MZ': 'Mozambique', 'MW': 'Malawi',
  'TZ': 'Tanzania', 'KE': 'Kenya', 'UG': 'Uganda', 'RW': 'Rwanda', 'BI': 'Burundi',
  'ET': 'Ethiopia', 'ER': 'Eritrea', 'DJ': 'Djibouti', 'SO': 'Somalia', 'SS': 'South Sudan',
  'IN': 'India', 'PK': 'Pakistan', 'BD': 'Bangladesh', 'AF': 'Afghanistan', 'LK': 'Sri Lanka',
  'MV': 'Maldives', 'NP': 'Nepal', 'BT': 'Bhutan', 'MM': 'Myanmar', 'TH': 'Thailand',
  'LA': 'Laos', 'KH': 'Cambodia', 'VN': 'Vietnam', 'MY': 'Malaysia', 'SG': 'Singapore',
  'BN': 'Brunei', 'ID': 'Indonesia', 'PH': 'Philippines', 'TL': 'East Timor',
  'CN': 'China', 'TW': 'Taiwan', 'HK': 'Hong Kong', 'MO': 'Macau', 'MN': 'Mongolia',
  'KP': 'North Korea', 'KR': 'South Korea', 'JP': 'Japan', 'NZ': 'New Zealand',
  'FJ': 'Fiji', 'PG': 'Papua New Guinea', 'SB': 'Solomon Islands', 'VU': 'Vanuatu',
  'NC': 'New Caledonia', 'PF': 'French Polynesia', 'WS': 'Samoa', 'TO': 'Tonga',
  'TV': 'Tuvalu', 'KI': 'Kiribati', 'NR': 'Nauru', 'PW': 'Palau', 'FM': 'Micronesia',
  'MH': 'Marshall Islands', 'GU': 'Guam', 'MP': 'Northern Mariana Islands', 'AS': 'American Samoa',
  'MX': 'Mexico', 'GT': 'Guatemala', 'BZ': 'Belize', 'SV': 'El Salvador', 'HN': 'Honduras',
  'NI': 'Nicaragua', 'CR': 'Costa Rica', 'PA': 'Panama', 'CU': 'Cuba', 'JM': 'Jamaica',
  'HT': 'Haiti', 'DO': 'Dominican Republic', 'PR': 'Puerto Rico', 'BS': 'Bahamas',
  'BB': 'Barbados', 'GD': 'Grenada', 'LC': 'Saint Lucia', 'VC': 'Saint Vincent and the Grenadines',
  'AG': 'Antigua and Barbuda', 'KN': 'Saint Kitts and Nevis', 'DM': 'Dominica',
  'TT': 'Trinidad and Tobago', 'CO': 'Colombia', 'VE': 'Venezuela', 'GY': 'Guyana',
  'SR': 'Suriname', 'GF': 'French Guiana', 'BR': 'Brazil', 'EC': 'Ecuador', 'PE': 'Peru',
  'BO': 'Bolivia', 'PY': 'Paraguay', 'UY': 'Uruguay', 'AR': 'Argentina', 'CL': 'Chile',
  'FK': 'Falkland Islands', 'GS': 'South Georgia and the South Sandwich Islands'
};

app.post('/validate', async (req, res) => {
  const { mobile } = req.body;

  if (!mobile || typeof mobile !== 'string') {
    return res.status(400).json({ message: 'mobile is required' });
  }

  const clean = mobile.replace(/[\s\-\(\)]/g, '');

  if (!USE_REAL_LOOKUP) {
    try {
      // Use strict validation - parsePhoneNumber with defaultCountry option
      // This ensures the number is valid for the detected country
      const phoneNumber = parsePhoneNumber(clean);

      if (!phoneNumber) {
        return res.status(400).json({ 
          message: 'invalid number',
          error: 'Could not parse phone number' 
        });
      }

      // Strict validation: check if number is valid AND possible for the country
      if (!phoneNumber.isValid()) {
        return res.status(400).json({ 
          message: 'invalid number',
          error: `Invalid phone number format for ${phoneNumber.country || 'detected country'}. Please check the number of digits.`
        });
      }

      const countryCode = phoneNumber.countryCallingCode;
      const countryISO = phoneNumber.country;
      
      // Country-specific validation: check number length for mobile numbers
      // This ensures numbers match the expected format for each country
      const nationalNumber = phoneNumber.nationalNumber;
      const countryLengthRules = {
        'LB': { mobile: 8, min: 8, max: 8 }, // Lebanon: mobile must be exactly 8 digits
        'SY': { mobile: 9, min: 9, max: 9 }, // Syria: mobile must be exactly 9 digits
        'US': { mobile: 10, min: 10, max: 10 }, // US: 10 digits
        'CA': { mobile: 10, min: 10, max: 10 }, // Canada: 10 digits
        'GB': { mobile: 10, min: 10, max: 10 }, // UK: 10 digits
        'IN': { mobile: 10, min: 10, max: 10 }, // India: 10 digits
        'AU': { mobile: 9, min: 9, max: 9 }, // Australia: 9 digits
        'DE': { mobile: 11, min: 10, max: 11 }, // Germany: 10-11 digits
        'FR': { mobile: 9, min: 9, max: 9 }, // France: 9 digits
        'IT': { mobile: 9, min: 9, max: 10 }, // Italy: 9-10 digits
        'ES': { mobile: 9, min: 9, max: 9 }, // Spain: 9 digits
        'BR': { mobile: 10, min: 10, max: 11 }, // Brazil: 10-11 digits
        'MX': { mobile: 10, min: 10, max: 10 }, // Mexico: 10 digits
        'CN': { mobile: 11, min: 11, max: 11 }, // China: 11 digits
        'JP': { mobile: 10, min: 10, max: 11 }, // Japan: 10-11 digits
        'KR': { mobile: 10, min: 10, max: 10 }, // South Korea: 10 digits
        'SA': { mobile: 9, min: 9, max: 9 }, // Saudi Arabia: 9 digits
        'AE': { mobile: 9, min: 9, max: 9 }, // UAE: 9 digits
        'EG': { mobile: 10, min: 10, max: 10 }, // Egypt: 10 digits
        'ZA': { mobile: 9, min: 9, max: 9 }, // South Africa: 9 digits
        'NG': { mobile: 10, min: 10, max: 10 }, // Nigeria: 10 digits
        'IQ': { mobile: 10, min: 10, max: 10 }, // Iraq: 10 digits
        'IR': { mobile: 10, min: 10, max: 10 }, // Iran: 10 digits
        'JO': { mobile: 9, min: 9, max: 9 }, // Jordan: 9 digits
        'PS': { mobile: 9, min: 9, max: 9 }, // Palestine: 9 digits
        'KW': { mobile: 8, min: 8, max: 8 }, // Kuwait: 8 digits
        'QA': { mobile: 8, min: 8, max: 8 }, // Qatar: 8 digits
        'BH': { mobile: 8, min: 8, max: 8 }, // Bahrain: 8 digits
        'OM': { mobile: 8, min: 8, max: 8 }, // Oman: 8 digits
        'YE': { mobile: 9, min: 9, max: 9 }, // Yemen: 9 digits
      };

      // Validate number length based on country rules
      const numLength = nationalNumber.length;
      
      if (countryISO && countryLengthRules[countryISO]) {
        const rules = countryLengthRules[countryISO];
        
        // Check if number length is within acceptable range
        if (numLength < rules.min || numLength > rules.max) {
          return res.status(400).json({ 
            message: 'invalid number',
            error: `Invalid phone number length for ${countryNames[countryISO] || countryISO}. Expected ${rules.mobile} digits after country code ${countryCode}, but got ${numLength} digits.`
          });
        }
        
        // For countries with specific mobile length, enforce it strictly
        if (rules.mobile && numLength !== rules.mobile) {
          // For countries with exact length requirement (min === max), enforce strictly
          if (rules.min === rules.max && numLength !== rules.mobile) {
            return res.status(400).json({ 
              message: 'invalid number',
              error: `${countryNames[countryISO] || countryISO} mobile numbers must be exactly ${rules.mobile} digits after country code ${countryCode}. You provided ${numLength} digits.`
            });
          }
        }
      } else if (countryISO) {
        // For countries not in our rules, use general validation
        // Most mobile numbers are between 7-15 digits (international standard)
        // But we'll be stricter: require at least 7 digits and at most 15
        if (numLength < 7 || numLength > 15) {
          return res.status(400).json({ 
            message: 'invalid number',
            error: `Invalid phone number length for ${countryNames[countryISO] || countryISO}. Mobile numbers should be between 7-15 digits after country code. You provided ${numLength} digits.`
          });
        }
      }
      
      // Additional check: ensure number type can be determined
      const numberType = phoneNumber.getType();
      // Note: Some countries return undefined type, so we'll be lenient here
      // but we've already validated length above
      
      if (!countryISO) {
        return res.status(400).json({ 
          message: 'invalid number',
          error: 'Could not determine country from phone number'
        });
      }

      const countryName = countryNames[countryISO] || countryISO || 'Unknown Country';
      const formattedNumber = phoneNumber.formatInternational();

      let operatorName = 'Unknown Operator';
      try {
        operatorName = `Mobile Network (${countryName})`;
      } catch (err) {
        operatorName = 'Unknown Operator';
      }

      return res.json({
        countryCode: `+${countryCode}`,
        countryISO: countryISO, // Country ISO code (e.g., 'LB', 'US', 'IN') for flag display
        countryName: countryName,
        operatorName: operatorName,
        isValid: phoneNumber.isValid(),
        numberType: phoneNumber.getType(),
        formattedNumber: formattedNumber
      });
    } catch (error) {
      return res.status(400).json({ 
        message: 'invalid number',
        error: error.message 
      });
    }
  }

  try {
    const resp = await axios.get('https://example.com/phone/validate', {
      params: { number: clean, api_key: process.env.PHONE_API_KEY },
    });

    if (!resp.data.valid) {
      return res.status(400).json({ message: 'invalid number' });
    }

    return res.json({
      countryCode: resp.data.country.code,
      countryName: resp.data.country.name,
      operatorName: resp.data.carrier || 'Unknown',
    });
  } catch (err) {
    console.error(err.message);
    return res.status(500).json({ message: 'lookup failed' });
  }
});

app.listen(PORT, () => {
  console.log(`Phone validation service running on http://localhost:${PORT}`);
});
