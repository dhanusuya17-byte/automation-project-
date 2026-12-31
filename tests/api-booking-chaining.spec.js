const { test, expect } = require('@playwright/test');

const baseURL = 'https://restful-booker.herokuapp.com';

test('creates, retrieves, and deletes a booking through API request chaining', async ({ request, page }) => {
  const bookingData = {
    firstname: 'Script',
    lastname: 'Execute',
    totalprice: 1200,
    depositpaid: true,
    bookingdates: {
      checkin: '2026-01-10',
      checkout: '2026-01-15',
    },
    additionalneeds: 'Breakfast',
  };

  const createResponse = await request.post(`${baseURL}/booking`, { data: bookingData });
  expect(createResponse.status()).toBe(200);

  const createdBooking = await createResponse.json();
  const bookingId = createdBooking.bookingid;
  expect(bookingId).toBeTruthy();
  console.log(`Generated booking ID: ${bookingId}`);

  const getResponse = await request.get(`${baseURL}/booking/${bookingId}`);
  expect(getResponse.status()).toBe(200);
  const retrievedBooking = await getResponse.json();
  expect(retrievedBooking).toMatchObject({
    firstname: bookingData.firstname,
    lastname: bookingData.lastname,
    totalprice: bookingData.totalprice,
    bookingdates: {
      checkin: bookingData.bookingdates.checkin,
    },
  });

  const authResponse = await request.post(`${baseURL}/auth`, {
    data: {
      username: 'admin',
      password: 'password123',
    },
  });
  expect(authResponse.status()).toBe(200);
  const { token } = await authResponse.json();
  expect(token).toBeTruthy();

  const deleteResponse = await request.delete(`${baseURL}/booking/${bookingId}`, {
    headers: {
      Cookie: `token=${token}`,
    },
  });
  expect(deleteResponse.status()).toBe(201);

  const deletedBookingResponse = await request.get(`${baseURL}/booking/${bookingId}`);
  expect(deletedBookingResponse.status()).toBe(404);

  await page.setContent(`
    <main>
      <h1>API booking chain: successful</h1>
      <p>Generated booking ID: ${bookingId}</p>
      <ul>
        <li>Create booking: HTTP ${createResponse.status()}</li>
        <li>Retrieve booking: HTTP ${getResponse.status()}</li>
        <li>Generate auth token: HTTP ${authResponse.status()}</li>
        <li>Delete booking: HTTP ${deleteResponse.status()}</li>
        <li>Verify deletion: HTTP ${deletedBookingResponse.status()}</li>
      </ul>
    </main>
  `);
  await page.screenshot({ path: 'api-booking-chaining-success.png', fullPage: true });
});
