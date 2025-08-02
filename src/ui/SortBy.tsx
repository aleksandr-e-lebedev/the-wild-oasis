import { useSearchParams } from 'react-router';
import Select from './Select';

export interface SortByProps {
  options: { value: string; label: string }[];
}

export default function SortBy({ options }: SortByProps) {
  // Global UI/Navigation State
  const [searchParams, setSearchParams] = useSearchParams();

  const sortBy = searchParams.get('sortBy') ?? '';

  function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    searchParams.set('sortBy', e.target.value);
    setSearchParams(searchParams);
  }

  return (
    <Select
      $variant="white"
      options={options}
      value={sortBy}
      onChange={handleChange}
    />
  );
}
