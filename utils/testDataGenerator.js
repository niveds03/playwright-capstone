import { faker } from '@faker-js/faker';

export function generateShippingData() {
  return {
    fullName: faker.person.fullName(),
    address: faker.location.streetAddress({ useFullAddress: true }),
    city: faker.location.city(),
    pincode: faker.string.numeric(6),
    phone: `+91 ${faker.string.numeric(10)}`,
  };
}

export function generatePaymentData() {
  return {
    cardNumber: `4111 ${faker.string.numeric(4)} ${faker.string.numeric(4)} ${faker.string.numeric(4)}`,
    expiry: '12/28',
    cvv: faker.string.numeric(3),
    upiId: `${faker.internet.username().toLowerCase()}@upi`,
  };
}

export function generateWrongCredentials() {
  return {
    email: faker.internet.email(),
    password: faker.internet.password({ length: 10 }),
  };
}
