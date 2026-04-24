"use client";

import { useEffect, useLayoutEffect } from "react";

/**
 * Safe layout effect — uses useLayoutEffect in the browser and useEffect
 * on the server to avoid SSR warnings.
 */
export const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;
