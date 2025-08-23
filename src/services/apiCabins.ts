import supabase, { SUPABASE_URL } from './supabase';
import type { Tables } from './supabase-overrided.types';

function getImageInfo(image: File) {
  const imageNamePrefix = String(Math.random());
  const imageBaseName = image.name;
  const imageName = `${imageNamePrefix}-${imageBaseName}`.replace('/', '');
  const imagePath = `${SUPABASE_URL}/storage/v1/object/public/cabin-images/${imageName}`;

  return { imageName, imagePath };
}

interface CabinToCreate {
  name: string;
  maxCapacity: number;
  regularPrice: number;
  discount: number;
  description: string;
  image: File;
}

export async function createCabin(cabinToCreate: CabinToCreate) {
  const { imageName, imagePath } = getImageInfo(cabinToCreate.image);

  // Image Bucket URL Example
  // https://ckednxuyojebzwhwvxyn.supabase.co/storage/v1/object/public/cabin-images/cabin-001.jpg

  // 1. Upload image
  // https://supabase.com/docs/reference/javascript/storage-from-upload
  const { error: storageError } = await supabase.storage
    .from('cabin-images')
    .upload(imageName, cabinToCreate.image);

  if (storageError) {
    console.error(storageError);
    throw new Error(
      'Cabin image could not be uploaded and the cabin was not created',
    );
  }

  // 2. Create cabin
  const { data: tableData, error: tableError } = await supabase
    .from('cabins')
    .insert([{ ...cabinToCreate, image: imagePath }])
    .select()
    .single();

  // 3. Delete image if there was an error creating cabin
  // https://supabase.com/docs/reference/javascript/storage-from-remove
  if (tableError) {
    await supabase.storage.from('cabin-images').remove([imageName]);

    console.error(tableError);
    throw new Error(
      'The cabin could not be created and cabin image was not uploaded',
    );
  }

  return tableData;
}

interface CabinToDuplicate {
  name: string;
  maxCapacity: number;
  regularPrice: number;
  discount: number;
  description: string;
  image: string; // path of existing image
}

export async function duplicateCabin(cabinToDuplicate: CabinToDuplicate) {
  const { data: tableData, error: tableError } = await supabase
    .from('cabins')
    .insert([cabinToDuplicate])
    .select()
    .single();

  if (tableError) {
    console.error(tableError);
    throw new Error('Cabin could not be duplicated');
  }

  return tableData;
}

export type Cabin = Tables<'cabins'>;

export async function getCabins() {
  const { data, error } = await supabase.from('cabins').select('*');

  if (error) {
    console.error(error);
    throw new Error('Cabins could not be loaded');
  }

  return data;
}
