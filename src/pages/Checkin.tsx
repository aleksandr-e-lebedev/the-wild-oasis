import CheckinBooking from '@/features/check-in-out/CheckinBooking';

/* 
  The rule: a page should not fetch data and also not have any other side effects. This is not a hard rule in React or in frontend development, but it's a rule that many people use because this makes the pages folder a lot cleaner and then leaves much of the development work in the features folder.
*/

export default function Checkin() {
  return <CheckinBooking />;
}
