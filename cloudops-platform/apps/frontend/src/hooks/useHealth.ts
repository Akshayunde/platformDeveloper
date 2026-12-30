import { useEffect, useState } from 'react';
import { getHealth } from '../services/health';

type Result = {
  time: string;
  response?: Awaited<ReturnType<typeof getHealth>>;
};
export function useHealth() {
  const [result, setResult] = useState<Result>();
  const [refreshId, setRefreshId] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    async function check() {
      try {
        const response = await getHealth(
          AbortSignal.any([controller.signal, AbortSignal.timeout(5000)]),
        );
        if (!controller.signal.aborted)
          setResult({ response, time: new Date().toLocaleTimeString() });
      } catch {
        if (!controller.signal.aborted)
          setResult({ time: new Date().toLocaleTimeString() });
      }
    }
    void check();
    const interval = setInterval(check, 30000);
    return () => {
      controller.abort();
      clearInterval(interval);
    };
  }, [refreshId]);
  return {
    result,
    refresh: () => {
      setResult(undefined);
      setRefreshId((id) => id + 1);
    },
  };
}
