import { createContext, useContext } from 'react';
import styled from 'styled-components';

const StyledTable = styled.div`
  border: 1px solid var(--color-grey-200);
  border-radius: 7px;

  font-size: 1.4rem;
  background-color: var(--color-grey-0);

  overflow: hidden;
`;

interface CommonRowProps {
  $columns: string;
}

const CommonRow = styled.div<CommonRowProps>`
  display: grid;
  grid-template-columns: ${(props) => props.$columns};
  column-gap: 2.4rem;
  align-items: center;

  transition: none;
`;

const StyledHeader = styled(CommonRow)`
  padding: 1.6rem 2.4rem;
  border-bottom: 1px solid var(--color-grey-100);

  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.4px;
  color: var(--color-grey-600);

  background-color: var(--color-grey-50);
`;

const StyledRow = styled(CommonRow)`
  padding: 1.2rem 2.4rem;

  &:not(:last-child) {
    border-bottom: 1px solid var(--color-grey-100);
  }
`;

const StyledBody = styled.section`
  margin: 0.4rem 0;
`;

const Footer = styled.footer`
  padding: 1.2rem;

  display: flex;
  justify-content: center;

  background-color: var(--color-grey-50);

  /* This will hide the footer when it contains no child elements. Possible thanks to the parent selector :has 🎉 */
  &:not(:has(*)) {
    display: none;
  }
`;

const Empty = styled.p`
  margin: 2.4rem;

  font-size: 1.6rem;
  font-weight: 500;
  text-align: center;
`;

interface Context {
  columns: string;
}

const TableContext = createContext<Context>({ columns: '' });
TableContext.displayName = 'TableState';

interface TableProps {
  children: React.ReactNode;
  columns: string;
}

function Table({ children, columns }: TableProps) {
  return (
    <TableContext.Provider value={{ columns }}>
      <StyledTable role="table">{children}</StyledTable>
    </TableContext.Provider>
  );
}

interface HeaderProps {
  children: React.ReactNode;
}

function Header({ children }: HeaderProps) {
  const { columns } = useContext(TableContext);

  return (
    <StyledHeader role="row" as="header" $columns={columns}>
      {children}
    </StyledHeader>
  );
}

interface RowProps {
  children: React.ReactNode;
}

function Row({ children }: RowProps) {
  const { columns } = useContext(TableContext);

  return (
    <StyledRow role="row" $columns={columns}>
      {children}
    </StyledRow>
  );
}

/* https://react-typescript-cheatsheet.netlify.app/docs/advanced/patterns_by_usecase/#generic-components */

interface BodyProps<TItem> {
  items: TItem[];
  renderItem: (item: TItem) => React.ReactNode;
}

function Body<TItem>({ items, renderItem }: BodyProps<TItem>) {
  if (!items.length) {
    return <Empty>No data to show at the moment</Empty>;
  }

  return <StyledBody>{items.map(renderItem)}</StyledBody>;
}

Table.Header = Header;
Table.Body = Body;
Table.Row = Row;
Table.Footer = Footer;

export default Table;
