import { useQueryClient, useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'react-router';

import { PAGE_SIZE } from '@/config';
import { getBookings } from '@/services/apiBookings';

type StatusFilterValue = 'all' | 'checked-out' | 'checked-in' | 'unconfirmed';

type SortByValue =
  | 'startDate-desc'
  | 'startDate-asc'
  | 'totalPrice-desc'
  | 'totalPrice-asc';

export function useBookings() {
  // Global Remote State
  const queryClient = useQueryClient();

  // Global UI/Navigation State
  const [searchParams, _setSearchParams] = useSearchParams();

  // FILTER
  const filterValue = searchParams.get('status') as StatusFilterValue | null;
  const filter =
    !filterValue || filterValue === 'all'
      ? null
      : { field: 'status', value: filterValue };

  // SORT
  const sortByRaw =
    (searchParams.get('sortBy') as SortByValue | null) ?? 'startDate-desc';
  const [field, direction] = sortByRaw.split('-') as [string, 'asc' | 'desc'];
  const sortBy = { field, direction };

  // PAGINATION
  const paramsPage = searchParams.get('page');
  const page = paramsPage ? Number(paramsPage) : 1;

  // QUERY
  const {
    isLoading,
    error,
    data: { bookings, count } = {},
  } = useQuery({
    queryKey: ['bookings', filter, sortBy, page], // 'filter', 'sortBy' and 'page' are additional dependencies
    queryFn: () => getBookings({ filter, sortBy, page }),
  });

  // PRE-FETCHING BOOKINGS DATA
  // https://tanstack.com/query/latest/docs/reference/QueryClient#queryclientprefetchquery
  const pageCount = Math.ceil((count ?? 0) / PAGE_SIZE);

  // Prefetching the next page
  if (page < pageCount) {
    void queryClient.prefetchQuery({
      queryKey: ['bookings', filter, sortBy, page + 1], // 'filter', 'sortBy' and 'page' are additional dependencies
      queryFn: () => getBookings({ filter, sortBy, page: page + 1 }),
    });
  }

  // Prefetching the prev page
  if (page > 1) {
    void queryClient.prefetchQuery({
      queryKey: ['bookings', filter, sortBy, page - 1], // 'filter', 'sortBy' and 'page' are additional dependencies
      queryFn: () => getBookings({ filter, sortBy, page: page - 1 }),
    });
  }

  return { isLoading, error, bookings, count };
}
