import styled from 'styled-components';

interface StyledSelectProps {
  $variant?: 'white';
}

const StyledSelect = styled.select<StyledSelectProps>`
  padding: 0.8rem 1.2rem;

  border: 1px solid
    ${(props) =>
      props.$variant === 'white'
        ? 'var(--color-grey-100)'
        : 'var(--color-grey-300)'};
  border-radius: var(--border-radius-sm);

  font-size: 1.4rem;
  font-weight: 500;

  box-shadow: var(--shadow-sm);
  background-color: var(--color-grey-0);
`;

type BuiltInSelectProps = React.DetailedHTMLProps<
  React.SelectHTMLAttributes<HTMLSelectElement>,
  HTMLSelectElement
>;

export interface SelectProps extends BuiltInSelectProps {
  $variant?: 'white';
  value: string;
  options: { value: string; label: string }[];
}

export default function Select(props: SelectProps) {
  const { $variant, value, onChange, options, ...restProps } = props;

  return (
    <StyledSelect
      $variant={$variant}
      value={value}
      onChange={onChange}
      {...restProps}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </StyledSelect>
  );
}
