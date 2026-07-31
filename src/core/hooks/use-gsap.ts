"use client";

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

export function useGsap(callback: gsap.ContextFunc, scope?: React.RefObject<any>) {
  const savedCallback = useRef(callback);
  savedCallback.current = callback;

  useEffect(() => {
    const ctx = gsap.context((self) => savedCallback.current(self), scope);
    return () => ctx.revert();
  }, [scope]);
}
