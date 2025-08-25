import { useQuery } from '@tanstack/react-query';
import { useSearchParams } from 'react-router';
import { subDays } from 'date-fns';

import type { ConfirmedStayAfterDate } from '@/services/apiBookings';
import { getStaysAfterDate } from '@/services/apiBookings';

const DEFAULT_NUM_DAYS = 7;

export function useRecentStays() {
  // Global UI/Navigation State
  const [searchParams, _setSearchParams] = useSearchParams();

  const urlNumDays = searchParams.get('last');

  const numDays = !urlNumDays ? DEFAULT_NUM_DAYS : Number(urlNumDays);
  const queryDate = subDays(new Date(), numDays).toISOString();

  // Global Remote State
  const { isFetching, isLoading, error, data } = useQuery({
    // eslint-disable-next-line @tanstack/query/exhaustive-deps
    queryKey: ['stays', `last-${String(numDays)}`],
    queryFn: () => getStaysAfterDate(queryDate),
  });

  const confirmedStays = data?.filter((stay) => {
    return stay.status === 'checked-in' || stay.status === 'checked-out';
  }) as ConfirmedStayAfterDate[] | undefined;

  return { isFetching, isLoading, error, stays: data, confirmedStays, numDays };
}

/* 
  Комментарий №1

  Документация React Query рекомендует в queryKey также включить константу queryDate, 
  от которой зависит queryFn. Т.е. queryKey должен быть таким:
  queryKey: ['bookings', `last-${String(numDays)}`, queryDate].

  После первого рендера компонента, в котором вызывается хук useRecentBookings,
  queryDate будет постоянно меняться, т.к. queryDate зависит от new Date().
  Соответственно, при каждом изменении queryDate будет заново вызываться queryFn.
  Что приведет к бесконечной череде API-запросов.
  React Query будет кэшировать каждый такой query. Например:
  cache: ["bookings","last-7","2024-09-24T15:34:04.132Z"]
  cache: ["bookings","last-7","2024-09-24T15:34:03.930Z"]
  cache: ["bookings","last-7","2024-09-24T15:34:03.747Z"]

  Поскольку каждый следующий вызов new Date() всегда возвращает значение большее,
  чем предыдущий вызов, и с точки зрения бизнес-логики нет смысла использовать 
  устаревшее значение queryDate, то нет и смысла кэшировать такие query. А значит 
  массив зависимостей queryKey следует сделать таким: 
  queryKey: ['bookings', `last-${String(numDays)}`].
  При таком массиве зависимостей всегда будут новые API-запросы при изменении 
  фильтра: 7, 30 или 90 дней, т.к. queryDate изменяется каждую ms.
  Данные будут сохраняться в кэш, но при смене фильтра не будут браться из кэша.
  Пример кэша:
  cache: ["bookings","last-7"]
 */

/* 
  Комментарий №2

  Т.к. данные никогда не будут браться их кэша, а каждый раз будет новый API-запрос
  при смене фильтра: 7, 30 или 90 дней, то Spinner в компоненте, использующем хук,
  нужно показывать в зависимости от истинности значения isFetching, а не isPending 
  или isLoading (как в остальных кастомных хуках).

  Из документации (https://tanstack.com/query/latest/docs/framework/react/guides/queries):
  isPending or status === 'pending' - The query has no data yet
  isFetching - In any state, if the query is fetching at any time (including background refetching) isFetching will be true.
*/

/* 
  Jonas' comment about stays

  Since we do not really need the stays themselves we could probably have built a better query where we also only select actually these stays that fit this condition here.

  Condition: stay.status === 'checked-in' || stay.status === 'checked-out'
*/
