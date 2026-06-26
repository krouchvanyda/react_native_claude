import {useState, useEffect, useRef, useCallback} from 'react';
import {toErrorMessage} from '../api/apiClient';

// Generic paginated list with pull-to-refresh + infinite scroll.
//
// `fetchPage(skip, limit)` must return `{items, total}` (total = full server
// count, used to know when to stop). `deps` re-initialises the list (e.g. when
// the search term or category changes). Returns the states/handlers a FlatList
// needs: data, loading (initial), refreshing, loadingMore, error, hasMore,
// loadMore(), refresh(), retry().
export default function usePaginatedList(fetchPage, deps = [], pageSize = 10) {
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(null);

  const skipRef = useRef(0);
  const busyRef = useRef(false);

  const load = useCallback(
    async mode => {
      // mode: 'initial' | 'refresh' | 'more'
      if (busyRef.current) {
        return;
      }
      busyRef.current = true;
      const skip = mode === 'more' ? skipRef.current : 0;

      if (mode === 'initial') {
        setLoading(true);
      } else if (mode === 'refresh') {
        setRefreshing(true);
      } else {
        setLoadingMore(true);
      }
      setError(null);

      try {
        const {items: pageItems, total: t} = await fetchPage(skip, pageSize);
        setTotal(t ?? 0);
        setItems(prev =>
          mode === 'more' ? [...prev, ...pageItems] : pageItems,
        );
        skipRef.current = skip + pageItems.length;
      } catch (e) {
        setError(toErrorMessage(e));
      } finally {
        setLoading(false);
        setRefreshing(false);
        setLoadingMore(false);
        busyRef.current = false;
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    deps,
  );

  useEffect(() => {
    skipRef.current = 0;
    load('initial');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  const hasMore = items.length < total;
  const loadMore = () => {
    if (!busyRef.current && hasMore) {
      load('more');
    }
  };

  return {
    data: items,
    total,
    loading,
    refreshing,
    loadingMore,
    error,
    hasMore,
    loadMore,
    refresh: () => load('refresh'),
    retry: () => load('initial'),
  };
}
