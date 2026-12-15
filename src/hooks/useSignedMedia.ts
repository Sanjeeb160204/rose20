'use client';

import { useEffect, useState } from 'react';

interface SignedMediaState {
  url: string | null;
  loading: boolean;
  configured: boolean;
  error: string | null;
}

export function useSignedMedia(mediaKey?: string): SignedMediaState {
  const [state, setState] = useState<SignedMediaState>({
    url: null,
    loading: Boolean(mediaKey),
    configured: true,
    error: null,
  });

  useEffect(() => {
    if (!mediaKey) {
      setState({ url: null, loading: false, configured: true, error: null });
      return;
    }

    let cancelled = false;
    setState((prev) => ({ ...prev, loading: true, error: null }));

    fetch(`/api/media/signed-url?key=${encodeURIComponent(mediaKey)}`, {
      cache: 'no-store',
    })
      .then(async (res) => {
        const data = await res.json();
        if (cancelled) return;
        if (!res.ok) {
          setState({
            url: null,
            loading: false,
            configured: true,
            error: data.error || 'Unable to load private media.',
          });
          return;
        }
        setState({
          url: data.url ?? null,
          loading: false,
          configured: Boolean(data.configured),
          error: data.url ? null : data.message || null,
        });
      })
      .catch(() => {
        if (cancelled) return;
        setState({
          url: null,
          loading: false,
          configured: true,
          error: 'Could not reach media server.',
        });
      });

    return () => {
      cancelled = true;
    };
  }, [mediaKey]);

  return state;
}
