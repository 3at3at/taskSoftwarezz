// phone-service/server.test.js
const request = require('supertest');
const express = require('express');
const cors = require('cors');
const { parsePhoneNumber } = require('libphonenumber-js');

// Import the app setup (we'll need to export it from server.js)
// For now, we'll create a test server
const app = express();
app.use(cors());
app.use(express.json());

// Mock the phone validation logic
app.post('/validate', async (req, res) => {
  const { mobile } = req.body;

  if (!mobile || typeof mobile !== 'string') {
    return res.status(400).json({ message: 'mobile is required' });
  }

  const clean = mobile.replace(/[\s\-\(\)]/g, '');

  try {
    const phoneNumber = parsePhoneNumber(clean);

    if (!phoneNumber || !phoneNumber.isValid()) {
      return res.status(400).json({ message: 'invalid number' });
    }

    const countryCode = phoneNumber.countryCallingCode;
    const countryISO = phoneNumber.country;
    const formattedNumber = phoneNumber.formatInternational();

    return res.json({
      countryCode: `+${countryCode}`,
      countryName: countryISO || 'Unknown Country',
      operatorName: `Mobile Network (${countryISO || 'Unknown'})`,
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
});

describe('Phone Validation Service', () => {
  describe('POST /validate', () => {
    test('should validate a valid Lebanon phone number', async () => {
      const response = await request(app)
        .post('/validate')
        .send({ mobile: '+96170666632' })
        .expect(200);

      expect(response.body).toHaveProperty('countryCode');
      expect(response.body).toHaveProperty('countryName');
      expect(response.body).toHaveProperty('operatorName');
      expect(response.body.countryCode).toBe('+961');
      expect(response.body.isValid).toBe(true);
    });

    test('should validate a valid India phone number', async () => {
      const response = await request(app)
        .post('/validate')
        .send({ mobile: '+919876543210' })
        .expect(200);

      expect(response.body.countryCode).toBe('+91');
      expect(response.body.isValid).toBe(true);
    });

    test('should validate a valid US phone number', async () => {
      const response = await request(app)
        .post('/validate')
        .send({ mobile: '+12025551234' })
        .expect(200);

      expect(response.body.countryCode).toBe('+1');
      expect(response.body.isValid).toBe(true);
    });

    test('should validate a valid UK phone number', async () => {
      const response = await request(app)
        .post('/validate')
        .send({ mobile: '+447911123456' })
        .expect(200);

      expect(response.body.countryCode).toBe('+44');
      expect(response.body.isValid).toBe(true);
    });

    test('should handle phone numbers with spaces', async () => {
      const response = await request(app)
        .post('/validate')
        .send({ mobile: '+961 70 666 632' })
        .expect(200);

      expect(response.body.countryCode).toBe('+961');
      expect(response.body.isValid).toBe(true);
    });

    test('should handle phone numbers with dashes', async () => {
      const response = await request(app)
        .post('/validate')
        .send({ mobile: '+1-202-555-1234' })
        .expect(200);

      expect(response.body.countryCode).toBe('+1');
      expect(response.body.isValid).toBe(true);
    });

    test('should reject invalid phone number (too short)', async () => {
      const response = await request(app)
        .post('/validate')
        .send({ mobile: '+123' })
        .expect(400);

      expect(response.body).toHaveProperty('message');
      expect(response.body.message).toContain('invalid');
    });

    test('should reject phone number without plus sign', async () => {
      const response = await request(app)
        .post('/validate')
        .send({ mobile: '96170666632' })
        .expect(400);

      expect(response.body).toHaveProperty('message');
    });

    test('should reject missing mobile field', async () => {
      const response = await request(app)
        .post('/validate')
        .send({})
        .expect(400);

      expect(response.body.message).toBe('mobile is required');
    });

    test('should reject empty mobile field', async () => {
      const response = await request(app)
        .post('/validate')
        .send({ mobile: '' })
        .expect(400);

      expect(response.body.message).toBe('mobile is required');
    });

    test('should reject non-string mobile field', async () => {
      const response = await request(app)
        .post('/validate')
        .send({ mobile: 1234567890 })
        .expect(400);

      expect(response.body.message).toBe('mobile is required');
    });

    test('should validate multiple countries', async () => {
      const countries = [
        { mobile: '+33612345678', code: '+33', name: 'France' },
        { mobile: '+4915123456789', code: '+49', name: 'Germany' },
        { mobile: '+61412345678', code: '+61', name: 'Australia' },
        { mobile: '+81901234567', code: '+81', name: 'Japan' },
        { mobile: '+8613800138000', code: '+86', name: 'China' },
        { mobile: '+5511987654321', code: '+55', name: 'Brazil' },
        { mobile: '+966501234567', code: '+966', name: 'Saudi Arabia' },
        { mobile: '+27821234567', code: '+27', name: 'South Africa' }
      ];

      for (const country of countries) {
        const response = await request(app)
          .post('/validate')
          .send({ mobile: country.mobile })
          .expect(200);

        expect(response.body.countryCode).toBe(country.code);
        expect(response.body.isValid).toBe(true);
      }
    });

    test('should return formatted number', async () => {
      const response = await request(app)
        .post('/validate')
        .send({ mobile: '+96170666632' })
        .expect(200);

      expect(response.body).toHaveProperty('formattedNumber');
      expect(response.body.formattedNumber).toContain('+961');
    });

    test('should return number type', async () => {
      const response = await request(app)
        .post('/validate')
        .send({ mobile: '+447911123456' })
        .expect(200);

      expect(response.body).toHaveProperty('numberType');
    });
  });
});

