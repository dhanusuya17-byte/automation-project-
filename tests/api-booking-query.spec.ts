import { expect, test } from '@playwright/test';
import { createBookingRequestBody } from '../APIHelper';

const baseURL = 'https://restful-booker.herokuapp.com';

test('creates a booking and retrieves its ID using name query parameters', async ({ request }) => {
  const bookingData = createBookingRequestBody();

  const createResponse = await request.post(`${baseURL}/booking`, {
    data: bookingData,
  });
  expect(createResponse.status()).toBe(200);
  expect(createResponse.statusText()).toBe('OK');
  expect(createResponse.headers()['content-type']).toContain('application/json');

  const createdBooking: {
    bookingid: number;
    booking: typeof bookingData;
  } = await createResponse.json();
  const bookingId = createdBooking.bookingid;
  expect(bookingId).toEqual(expect.any(Number));
  expect(createdBooking.booking).toMatchObject({
    firstname: bookingData.firstname,
    lastname: bookingData.lastname,
    bookingdates: bookingData.bookingdates,
  });
  console.log(`Generated booking ID: ${bookingId}`);

  const lookupResponse = await request.get(`${baseURL}/booking`, {
    params: {
      firstname: bookingData.firstname,
      lastname: bookingData.lastname,
    },
  });
  expect(lookupResponse.status()).toBe(200);
  expect(lookupResponse.statusText()).toBe('OK');

  const retrievedBookings: Array<{ bookingid: number }> = await lookupResponse.json();
  expect(Array.isArray(retrievedBookings)).toBe(true);
  const retrievedBookingIds = retrievedBookings.map((booking) => booking.bookingid);
  expect(retrievedBookingIds.every((id) => typeof id === 'number')).toBe(true);
  console.log(`Retrieved booking IDs: ${JSON.stringify(retrievedBookingIds)}`);
  expect(retrievedBookingIds).toContain(bookingId);
});
