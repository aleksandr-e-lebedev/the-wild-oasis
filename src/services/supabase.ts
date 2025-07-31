// https://supabase.com/docs/reference/javascript/typescript-support#using-typescript-type-definitions

import { createClient } from '@supabase/supabase-js';
import type { Database } from './supabase-overrided.types';

export const SUPABASE_URL = 'https://ckednxuyojebzwhwvxyn.supabase.co';
const SUPABASE_KEY = 'sb_publishable_XWbXszKk1o7J5pSKlW8uDg_qGonXfLt';
const supabase = createClient<Database>(SUPABASE_URL, SUPABASE_KEY);

export default supabase;
