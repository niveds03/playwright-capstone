import { faker } from '@faker-js/faker';

export function generateShippingData() {
  return {
    fullName: faker.person.fullName(),
    address: faker.location.streetAddress({ useFullAddress: true }),
    city: faker.location.city(),
    pincode: faker.string.numeric(6), // 6-digit Indian pincode
    phone: `+91 ${faker.string.numeric(10)}`,
  };
}

export function generatePaymentData() {
  return {
    // Matches maxlength="19" (16 digits + 3 spaces)
    cardNumber: `4111 ${faker.string.numeric(4)} ${faker.string.numeric(4)} ${faker.string.numeric(4)}`,
    expiry: '12/28',
    cvv: faker.string.numeric(3), // Matches maxlength="3"
    upiId: `${faker.internet.username().toLowerCase()}@upi`,
  };
}

export function generateWrongCredentials() {
  return {
    email: faker.internet.email(),
    password: faker.internet.password({ length: 10 }), // >= 6 chars to trigger invalid credentials check
  };
}
