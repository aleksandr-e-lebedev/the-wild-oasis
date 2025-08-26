import type { Except, Merge } from 'type-fest';

import supabase from './supabase';
import type { Tables } from './supabase-overrided.types';

import { PAGE_SIZE } from '@/config';
import { getToday } from '@/utils';

export type Booking = Merge<
  Except<Tables<'bookings'>, 'cabinId' | 'guestId'>,
  {
    cabins: { name: string };
    guests: { fullName: string; email: string };
  }
>;

interface GetBookingsOptions {
  filter?: {
    field: string;
    value: string;
  } | null;

  sortBy?: {
    field: string;
    direction: 'asc' | 'desc';
  } | null;

  page?: number;
}

export async function getBookings(options?: GetBookingsOptions) {
  let query = supabase
    .from('bookings')
    .select(
      'id, created_at, startDate, endDate, numNights, numGuests, status, totalPrice, cabins(name), guests(fullName, email)',
      { count: 'exact' },
    );

  // FILTER
  if (options?.filter) {
    const { filter } = options;
    query = query.eq(filter.field, filter.value);
  }

  // SORT
  if (options?.sortBy) {
    const { sortBy } = options;
    query = query.order(sortBy.field, {
      ascending: sortBy.direction === 'asc',
    });
  }

  // PAGINATION
  if (options?.page) {
    const from = (options.page - 1) * PAGE_SIZE;
    const to = from + PAGE_SIZE - 1;
    query.range(from, to);
  }

  const {
    data: bookings,
    error,
    count,
  } = await query.overrideTypes<Booking[], { merge: false }>();

  if (error) {
    console.error(error);
    throw new Error('Bookings could not be loaded');
  }

  return { bookings, count };
}

export type DetailedBooking = Merge<
  Except<Tables<'bookings'>, 'cabinId' | 'guestId'>,
  {
    cabins: Tables<'cabins'>;
    guests: Tables<'guests'>;
  }
>;

export async function getBooking(id: number) {
  const { data: booking, error } = await supabase
    .from('bookings')
    .select('*, cabins(*), guests(*)')
    .eq('id', id)
    .single();

  if (error) {
    console.error(error);
    throw new Error('Booking not found');
  }

  return booking as DetailedBooking;
}

export interface BookingAfterDate {
  created_at: string;
  totalPrice: number;
  extrasPrice: number;
}

// Returns all BOOKINGS that are were created after the given date.
// Useful to get bookings created in the last 30 days, for example.
// date: ISOString
export async function getBookingsAfterDate(date: string) {
  const { data: bookings, error } = await supabase
    .from('bookings')
    .select('created_at, totalPrice, extrasPrice')
    .gte('created_at', date)
    .lte('created_at', getToday({ end: true }));

  if (error) {
    console.error(error);
    throw new Error('Bookings could not get loaded');
  }

  return bookings;
}

type StayAfterDate = Merge<
  Tables<'bookings'>,
  {
    guests: { fullName: string };
  }
>;

export type ConfirmedStayAfterDate = Merge<
  StayAfterDate,
  {
    status: 'checked-in' | 'checked-out';
  }
>;

// Returns all STAYS that are were created after the given date.
// date: ISOString
export async function getStaysAfterDate(date: string) {
  const { data: stays, error } = await supabase
    .from('bookings')
    .select('*, guests(fullName)')
    .gte('startDate', date)
    .lte('startDate', getToday())
    .overrideTypes<StayAfterDate[], { merge: false }>();

  if (error) {
    console.error(error);
    throw new Error('Bookings could not get loaded');
  }

  return stays;
}

// Here Activity means Active Booking
export type Activity = Merge<
  Tables<'bookings'>,
  {
    guests: { fullName: string; nationality: string; countryFlag: string };
  }
>;

// Activity means that there is a check in or a check out today
export async function getStaysTodayActivity() {
  const { data: activities, error } = await supabase
    .from('bookings')
    .select('*, guests(fullName, nationality, countryFlag)')
    .or(
      `and(status.eq.unconfirmed,startDate.eq.${getToday()}),and(status.eq.checked-in,endDate.eq.${getToday()})`,
    )
    .order('created_at')
    .overrideTypes<Activity[], { merge: false }>();

  // Equivalent to this. But by querying this, we only download the data we actually need,
  // otherwise we would need ALL bookings ever created.
  // (stay.status === 'unconfirmed' && isToday(new Date(stay.startDate))) ||
  // (stay.status === 'checked-in' && isToday(new Date(stay.endDate)))

  if (error) {
    console.error(error);
    throw new Error('Bookings could not get loaded');
  }

  return activities;
}

interface UpdateBookingArgs {
  id: number;
  values: Partial<DetailedBooking>;
}

export async function updateBooking({ id, values }: UpdateBookingArgs) {
  const { data: booking, error } = await supabase
    .from('bookings')
    .update(values)
    .eq('id', id)
    .select()
    .single();

  if (error) {
    console.error(error);
    throw new Error('Booking could not be updated');
  }

  return booking;
}

export async function deleteBooking(id: number) {
  // REMEMBER RLS POLICIES
  const { data, error } = await supabase.from('bookings').delete().eq('id', id);

  if (error) {
    console.error(error);
    throw new Error('Booking could not be deleted');
  }

  return data;
}
