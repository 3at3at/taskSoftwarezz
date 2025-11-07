# Phone Validation Service

A microservice that validates phone numbers from all countries worldwide.

## What It Does

- Validates phone numbers using Google's libphonenumber algorithm
- Supports 200+ countries
- Returns country code, country name, and formatted number
- Works offline (no external API calls needed)

## Quick Start

```bash
# Install dependencies
npm install

# Start the server
node server.js
```

Server runs on: `http://localhost:4000`

## API

### POST /validate

Validates a phone number.

**Request:**
```json
{
  "mobile": "+96170666632"
}
```

**Response:**
```json
{
  "countryCode": "+961",
  "countryName": "Lebanon",
  "operatorName": "Mobile Network (Lebanon)",
  "isValid": true,
  "formattedNumber": "+961 70 666 632"
}
```

## Testing

```bash
npm test
```

## Dependencies

- `express` - Web framework
- `cors` - Cross-origin requests
- `libphonenumber-js` - Phone number validation

## For Beginners

This service:
1. Receives a phone number
2. Validates it using a library
3. Returns information about the number

No database needed - it's a simple validation service.

