import { faker } from '@faker-js/faker';

export interface BookingRequestBody {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: {
    checkin: string;
    checkout: string;
  };
  additionalneeds: string;
}

export function createBookingRequestBody(): BookingRequestBody {
  const checkinDate = new Date();
  checkinDate.setUTCDate(checkinDate.getUTCDate() + 1);

  const checkoutDate = new Date(checkinDate);
  checkoutDate.setUTCDate(checkoutDate.getUTCDate() + 1);

  return {
    firstname: faker.person.firstName(),
    lastname: faker.person.lastName(),
    totalprice: faker.number.int({ min: 1000, max: 10000 }),
    depositpaid: true,
    bookingdates: {
      checkin: checkinDate.toISOString().slice(0, 10),
      checkout: checkoutDate.toISOString().slice(0, 10),
    },
    additionalneeds: 'Breakfast',
  };
}
