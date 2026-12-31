const { test, expect } = require('@playwright/test');

test('retrieves booking IDs using guest name query parameters', async ({ request, page }) => {
  const response = await request.get('https://restful-booker.herokuapp.com/booking', {
    params: {
      firstname: 'Mary',
      lastname: 'Ericssson',
    },
  });

  expect(response.status()).toBe(200);
  const bookings = await response.json();
  expect(Array.isArray(bookings)).toBe(true);

  const bookingIds = bookings.map((booking) => booking.bookingid);
  expect(bookingIds.every((bookingId) => typeof bookingId === 'number')).toBe(true);
  console.log(`Retrieved booking IDs: ${JSON.stringify(bookingIds)}`);

  const formattedResponse = JSON.stringify(bookings, null, 2);
  const idsOutput = bookingIds.length
    ? `<ul>${bookingIds.map((bookingId) => `<li>${bookingId}</li>`).join('')}</ul>`
    : '<p>No matching booking IDs were returned.</p>';

  await page.setContent(`
    <main>
      <h1>Booking ID query result</h1>
      <p><strong>Request:</strong> GET /booking</p>
      <h2>Query parameters</h2>
      <ul>
        <li>firstname = Mary</li>
        <li>lastname = Ericssson</li>
      </ul>
      <p><strong>HTTP status:</strong> ${response.status()}</p>
      <h2>Retrieved booking IDs</h2>
      ${idsOutput}
      <h2>Response body</h2>
      <pre>${formattedResponse}</pre>
    </main>
  `);
  await page.screenshot({ path: 'practical-3-query-params-response.png', fullPage: true });
});
