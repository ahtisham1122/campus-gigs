import { useEffect, useState } from "react";
import api, { apiError } from "../services/api";

export default function useApiData(path) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!path) return;
    const controller = new AbortController();

    api.get(path, { signal: controller.signal })
      .then(({ data }) => {
        if (!controller.signal.aborted) setResult({ path, attempt, data });
      })
      .catch((error) => {
        if (!controller.signal.aborted) {
          setResult({ path, attempt, error: apiError(error, "Could not load this information.") });
        }
      });
    return () => controller.abort();
  }, [path, attempt]);

  const current = path && result?.path === path ? result : null;
  return {
    data: current?.data,
    error: current?.error,
    loading: Boolean(path && current?.attempt !== attempt),
    reload: () => setAttempt((value) => value + 1),
  };
}
