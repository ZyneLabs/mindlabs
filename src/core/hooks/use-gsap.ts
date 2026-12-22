"use client";

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export function useGsap(
  callback: gsap.ContextFunc,
  scopeOrDeps?: React.RefObject<Element | null> | React.DependencyList | null,
  deps: React.DependencyList = []
) {
  const isArray = Array.isArray(scopeOrDeps);
  const scope = isArray
    ? undefined
    : (scopeOrDeps as React.RefObject<Element | null> | null | undefined);
  const dependencies = isArray ? (scopeOrDeps as React.DependencyList) : deps;

  const callbackRef = useRef(callback);

  useEffect(() => {
    callbackRef.current = callback;
  });

  useEffect(() => {
    const ctx = gsap.context((context) => {
      callbackRef.current(context);
    }, scope || undefined);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);
}
