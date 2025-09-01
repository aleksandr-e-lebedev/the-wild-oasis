import { useSearchParams } from 'react-router';
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi2';
import styled from 'styled-components';

import { PAGE_SIZE } from '@/config';

const StyledPagination = styled.div`
  width: 100%;

  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const P = styled.p`
  margin-left: 0.8rem;
  font-size: 1.4rem;

  & span {
    font-weight: 600;
  }
`;

const Buttons = styled.div`
  display: flex;
  gap: 0.6rem;
`;

const PaginationButton = styled.button<{ $active?: boolean }>`
  padding: 0.6rem 1.2rem;

  border: none;
  border-radius: var(--border-radius-sm);

  font-size: 1.4rem;
  font-weight: 500;
  color: ${(props) => (props.$active ? ' var(--color-brand-50)' : 'inherit')};

  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.4rem;

  background-color: ${(props) =>
    props.$active ? ' var(--color-brand-600)' : 'var(--color-grey-50)'};

  transition: all 0.3s;

  &:has(span:last-child) {
    padding-left: 0.4rem;
  }

  &:has(span:first-child) {
    padding-right: 0.4rem;
  }

  & svg {
    width: 1.8rem;
    height: 1.8rem;
  }

  &:hover:not(:disabled) {
    color: var(--color-brand-50);
    background-color: var(--color-brand-600);
  }
`;

export interface PaginationProps {
  count: number;
}

export default function Pagination({ count }: PaginationProps) {
  // Global Navigation State
  const [searchParams, setSearchParams] = useSearchParams();

  const paramsPage = searchParams.get('page');
  const currentPage = paramsPage ? Number(paramsPage) : 1;
  const pageCount = Math.ceil(count / PAGE_SIZE);

  function nextPage() {
    const next = currentPage === pageCount ? currentPage : currentPage + 1;

    searchParams.set('page', String(next));
    setSearchParams(searchParams);
  }

  function prevPage() {
    const prev = currentPage === 1 ? currentPage : currentPage - 1;

    searchParams.set('page', String(prev));
    setSearchParams(searchParams);
  }

  if (pageCount <= 1) return null;

  return (
    <StyledPagination>
      <P>
        Showing <span>{(currentPage - 1) * PAGE_SIZE + 1}</span> to{' '}
        <span>
          {currentPage === pageCount ? count : currentPage * PAGE_SIZE}
        </span>{' '}
        of <span>{count}</span> results
      </P>

      <Buttons>
        <PaginationButton onClick={prevPage} disabled={currentPage === 1}>
          <HiChevronLeft /> <span>Previous</span>
        </PaginationButton>

        <PaginationButton
          onClick={nextPage}
          disabled={currentPage === pageCount}
        >
          <span>Next</span> <HiChevronRight />
        </PaginationButton>
      </Buttons>
    </StyledPagination>
  );
}
