const { test, expect } = require('@playwright/test');
const { faker } = require('@faker-js/faker');
const { DateTime } = require('luxon');

test('creates a booking with dynamic request data', async ({ request }) => {
  const checkin = DateTime.now().toISODate();
  const checkout = DateTime.fromISO(checkin).plus({ days: 1 }).toISODate();
  const bookingData = {
    firstname: faker.person.firstName(),
    lastname: faker.person.lastName(),
    totalprice: faker.number.int({ min: 100, max: 10000 }),
    depositpaid: true,
    bookingdates: { checkin, checkout },
    additionalneeds: 'super bowls',
  };

  const response = await request.post('https://restful-booker.herokuapp.com/booking', {
    data: bookingData,
  });

  expect(response.status()).toBe(200);

  const responseBody = await response.json();
  expect(responseBody.booking).toMatchObject({
    firstname: bookingData.firstname,
    lastname: bookingData.lastname,
    totalprice: bookingData.totalprice,
    depositpaid: bookingData.depositpaid,
    bookingdates: {
      checkin: bookingData.bookingdates.checkin,
      checkout: bookingData.bookingdates.checkout,
    },
  });
});
