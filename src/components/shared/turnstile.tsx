'use client';

import React, {
  useEffect,
  useRef,
  useState,
  useImperativeHandle,
  forwardRef,
} from 'react';
import type { TurnstileProps, TurnstileRef, CloudflareTurnstile } from '@/core/types';

declare global {
  interface Window {
    turnstile?: CloudflareTurnstile;
  }
}

const Turnstile = forwardRef<TurnstileRef, TurnstileProps>(
  (
    {
      onSuccess,
      onError,
      onExpire,
      theme = 'dark',
      size = 'flexible',
      action = 'contact',
      className = '',
    },
    ref
  ) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const widgetIdRef = useRef<string | null>(null);
    const [token, setToken] = useState<string>('');

    // Store callbacks in ref to prevent widget re-initialization loops on parent state changes
    const callbacksRef = useRef({ onSuccess, onError, onExpire });
    useEffect(() => {
      callbacksRef.current = { onSuccess, onError, onExpire };
    }, [onSuccess, onError, onExpire]);

    const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

    useImperativeHandle(ref, () => ({
      reset: () => {
        setToken('');
        if (typeof window !== 'undefined' && window.turnstile && widgetIdRef.current) {
          try {
            window.turnstile.reset(widgetIdRef.current);
          } catch (e) {
            console.error('Error resetting Turnstile widget:', e);
          }
        }
      },
      getResponse: () => {
        if (typeof window !== 'undefined' && window.turnstile && widgetIdRef.current) {
          return window.turnstile.getResponse(widgetIdRef.current) || null;
        }
        return token || null;
      },
    }));

    useEffect(() => {
      if (!siteKey) return;

      let intervalId: NodeJS.Timeout | null = null;
      let attempts = 0;
      const maxAttempts = 50; // up to ~5 seconds

      const initWidget = () => {
        if (!containerRef.current || widgetIdRef.current) return true;

        if (window.turnstile && typeof window.turnstile.render === 'function') {
          try {
            widgetIdRef.current = window.turnstile.render(containerRef.current, {
              sitekey: siteKey,
              theme,
              size,
              action,
              callback: (newToken: string) => {
                setToken(newToken);
                callbacksRef.current.onSuccess?.(newToken);
              },
              'error-callback': (err: unknown) => {
                setToken('');
                callbacksRef.current.onError?.(err);
              },
              'expired-callback': () => {
                setToken('');
                callbacksRef.current.onExpire?.();
              },
            });
            return true;
          } catch (renderError) {
            console.error('Turnstile render failed:', renderError);
            return false;
          }
        }
        return false;
      };

      // Try immediate render
      const rendered = initWidget();

      // If script is still loading, wait for it
      if (!rendered) {
        intervalId = setInterval(() => {
          attempts++;
          const done = initWidget();
          if (done || attempts >= maxAttempts) {
            if (intervalId) clearInterval(intervalId);
          }
        }, 100);
      }

      return () => {
        if (intervalId) clearInterval(intervalId);
        if (window.turnstile && widgetIdRef.current) {
          try {
            window.turnstile.remove(widgetIdRef.current);
          } catch {
            // Widget might already be cleared from DOM
          }
          widgetIdRef.current = null;
        }
      };
    }, [siteKey, theme, size, action]);

    if (!siteKey) {
      if (process.env.NODE_ENV !== 'production') {
        return (
          <div className="p-3 my-2 border border-dashed border-yellow-500/40 bg-yellow-500/10 text-yellow-300 rounded-xl text-xs">
            <strong>Turnstile Configuration Required:</strong> Set{' '}
            <code className="text-brand-lime font-mono">NEXT_PUBLIC_TURNSTILE_SITE_KEY</code> in{' '}
            <code className="font-mono">.env.local</code>.
          </div>
        );
      }
      return null;
    }

    return (
      <div className={`turnstile-wrapper my-2 ${className}`}>
        <div ref={containerRef} className="min-h-[65px] flex items-center" />
        <input type="hidden" name="cf-turnstile-response" value={token} />
      </div>
    );
  }
);

Turnstile.displayName = 'Turnstile';

export default Turnstile;
