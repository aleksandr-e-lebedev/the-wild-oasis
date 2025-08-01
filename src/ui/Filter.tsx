import { useSearchParams } from 'react-router';
import styled, { css } from 'styled-components';

const StyledFilter = styled.div`
  padding: 0.4rem;

  border: 1px solid var(--color-grey-100);
  border-radius: var(--border-radius-sm);

  display: flex;
  gap: 0.4rem;

  box-shadow: var(--shadow-sm);
  background-color: var(--color-grey-0);
`;

interface FilterButtonProps {
  $active?: boolean;
}

const FilterButton = styled.button<FilterButtonProps>`
  /* To give the same height as select */
  padding: 0.44rem 0.8rem;

  border: none;
  border-radius: var(--border-radius-sm);

  font-size: 1.4rem;
  font-weight: 500;

  background-color: var(--color-grey-0);

  ${(props) =>
    props.$active &&
    css`
      color: var(--color-brand-50);
      background-color: var(--color-brand-600);
    `}

  transition: all 0.3s;

  &:hover:not(:disabled) {
    color: var(--color-brand-50);
    background-color: var(--color-brand-600);
  }
`;

export interface FilterProps<TValue> {
  filterField: string;
  options: { value: TValue; label: string }[];
}

export default function Filter<TValue = string>(props: FilterProps<TValue>) {
  const { filterField, options } = props;

  // Global Navigation State
  const [searchParams, setSearchParams] = useSearchParams();

  const currentFilterValue =
    searchParams.get(filterField) ?? (options.at(0)?.value as string);

  function handleClick(value: TValue) {
    searchParams.set(filterField, value as string);
    if (searchParams.get('page')) searchParams.set('page', '1');
    setSearchParams(searchParams);
  }

  return (
    <StyledFilter>
      {options.map((option) => (
        <FilterButton
          key={option.value as string}
          $active={option.value === currentFilterValue}
          disabled={option.value === currentFilterValue}
          onClick={() => {
            handleClick(option.value);
          }}
        >
          {option.label}
        </FilterButton>
      ))}
    </StyledFilter>
  );
}
