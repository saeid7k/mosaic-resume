'use client';

import { setAnalyticsIgnored } from "@/lib/analytics";
import { useEffect } from "react";

export default function ExcludeMeSetter() {
  useEffect(() => {
    setAnalyticsIgnored();
  }, []);

  return null;
}