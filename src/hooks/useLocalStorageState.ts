import { useState, useEffect } from 'react';

type StoredData<T> = string | null | T;

// eslint-disable-next-line @typescript-eslint/no-unnecessary-type-parameters
function getDataFromStorage<T>(key: string): T | null {
  let data: StoredData<T> = localStorage.getItem(key);

  if (data) {
    data = JSON.parse(data) as T;
  } else {
    data = null;
  }

  return data;
}

// eslint-disable-next-line @typescript-eslint/no-unnecessary-type-parameters
function setDataToStorage<T>(key: string, data: T): void {
  localStorage.setItem(key, JSON.stringify(data));
}

export function useLocalStorageState<TState>(
  key: string,
  defaultValue: TState,
): [TState, React.Dispatch<React.SetStateAction<TState>>] {
  const [state, setState] = useState<TState>(
    () => getDataFromStorage<TState>(key) ?? defaultValue,
  );

  // Sync with External System: Local Storage
  useEffect(() => {
    setDataToStorage<TState>(key, state);
  }, [key, state]);

  return [state, setState];
}
