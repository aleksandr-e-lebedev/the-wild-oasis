import type { UserAttributes } from '@supabase/supabase-js';
import supabase, { SUPABASE_URL } from './supabase';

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

interface UpdateCurrentUserArgs {
  fullName?: string;
  password?: string;
  avatar?: File | null;
}

export async function updateCurrentUser(args: UpdateCurrentUserArgs) {
  const { fullName, password, avatar } = args;

  // 1. Update fullName or password
  let userAttributes: UserAttributes = {};

  if (fullName) userAttributes = { data: { fullName } };
  if (password) userAttributes = { password };

  const {
    data: { user },
    error,
  } = await supabase.auth.updateUser(userAttributes);

  if (!user) {
    throw new Error('User not found');
  }

  if (error) {
    console.log(error);
    throw new Error(error.message);
  }

  if (!avatar) {
    return user;
  }

  // 2. Upload the avatar image
  const fileName = `avatar-${user.id}-${String(Math.random())}`;
  const avatarUrl = `${SUPABASE_URL}/storage/v1/object/public/avatars/${fileName}`;

  const { error: storageError } = await supabase.storage
    .from('avatars')
    .upload(fileName, avatar);

  if (storageError) {
    console.log(storageError);
    throw new Error(storageError.message);
  }

  // 3. Update avatar in the user
  userAttributes = { data: { avatar: avatarUrl } };

  const {
    data: { user: updatedUser },
    error: updateError,
  } = await supabase.auth.updateUser(userAttributes);

  if (!updatedUser) {
    throw new Error('User not found');
  }

  if (updateError) {
    console.log(updateError);
    throw new Error(updateError.message);
  }

  return updatedUser;
}
