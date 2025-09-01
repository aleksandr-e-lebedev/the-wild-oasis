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

interface CabinToUpdate {
  id: number;
  created_at: string;
  name: string;
  maxCapacity: number;
  regularPrice: number;
  discount: number;
  description: string;
  image: File | string; // new image | path of existing image
}

export async function updateCabin(cabinToUpdate: CabinToUpdate) {
  let imageName = '';
  let imagePath = '';

  if (cabinToUpdate.image instanceof File) {
    // a) Cabin image is new image
    const imageInfo = getImageInfo(cabinToUpdate.image);
    imageName = imageInfo.imageName;
    imagePath = imageInfo.imagePath;

    // 1. Upload new image
    // https://supabase.com/docs/reference/javascript/storage-from-upload
    const { error: storageError } = await supabase.storage
      .from('cabin-images')
      .upload(imageName, cabinToUpdate.image);

    if (storageError) {
      console.error(storageError);
      throw new Error(
        'Cabin image could not be uploaded and the cabin was not updated',
      );
    }
  } else {
    // b) Cabin image is existing image
    imagePath = cabinToUpdate.image;
  }

  // 2. Update cabin
  const { data: tableData, error: tableError } = await supabase
    .from('cabins')
    .update({ ...cabinToUpdate, image: imagePath })
    .eq('id', cabinToUpdate.id)
    .select();

  // 3. Delete new uploaded image if there was an error updating cabin
  // https://supabase.com/docs/reference/javascript/storage-from-remove
  if (tableError && cabinToUpdate.image instanceof File) {
    await supabase.storage.from('cabin-images').remove([imageName]);

    console.error(tableError);
    throw new Error(
      'The cabin could not be updated and cabin image was not uploaded',
    );
  }

  if (tableError) {
    console.error(tableError);
    throw new Error('The cabin could not be updated');
  }

  return tableData;
}

export async function deleteCabin(id: number) {
  const { error } = await supabase.from('cabins').delete().eq('id', id);

  if (error) {
    console.error(error);
    throw new Error('Cabin could not be deleted');
  }
}
