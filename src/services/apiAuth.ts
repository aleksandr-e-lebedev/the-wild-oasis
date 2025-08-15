import supabase from './supabase';

interface SignupArgs {
  fullName: string;
  email: string;
  password: string;
}

export async function signup({ fullName, email, password }: SignupArgs) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { fullName, avatar: '' } },
  });

  if (error) {
    console.log(error);
    throw new Error(error.message);
  }

  return data;
}

interface LoginArgs {
  email: string;
  password: string;
}

export async function login({ email, password }: LoginArgs) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    console.log(error);
    throw new Error(error.message);
  }

  return data;
}

export interface UserMetadata {
  fullName: string;
  avatar: string;
}

export async function getCurrentUser() {
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session) {
    throw new Error('User is not signed-in or has logged out');
  }

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error('User not found');
  }

  if (error) {
    console.log(error);
    throw new Error(error.message);
  }

  return user;
}

export async function logout() {
  const { error } = await supabase.auth.signOut();

  if (error) {
    console.log(error);
    throw new Error(error.message);
  }
}
