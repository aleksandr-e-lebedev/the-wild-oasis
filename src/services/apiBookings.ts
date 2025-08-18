import type { Except, Merge } from 'type-fest';

import supabase from './supabase';
import type { Tables } from './supabase-overrided.types';

import { PAGE_SIZE } from '@/config';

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
