import supabase from './supabase';
import type { Tables } from './supabase-overrided.types';

export type Settings = Tables<'settings'>;

export async function getSettings() {
  const { data: settings, error } = await supabase
    .from('settings')
    .select('*')
    .single();

  if (error) {
    console.error(error);
    throw new Error('Settings could not be loaded');
  }
  return settings;
}

type Values = Partial<Settings>;

// We expect a newSetting object that looks like { setting: newValue }
export async function updateSettings(values: Values) {
  const { data: settings, error } = await supabase
    .from('settings')
    .update(values)
    // There is only ONE row of settings, and it has the ID=1, and so this is the updated one
    .eq('id', 1)
    .single();

  if (error) {
    console.error(error);
    throw new Error('Settings could not be updated');
  }

  return settings;
}
