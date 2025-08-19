import supabase from './supabase';
import type { Tables } from './supabase-overrided.types';

export type Cabin = Tables<'cabins'>;

export async function getCabins() {
  const { data, error } = await supabase.from('cabins').select('*');

  if (error) {
    console.error(error);
    throw new Error('Cabins could not be loaded');
  }

  return data;
}
