"use client";

import { useSyncExternalStore } from "react";
import { GoogleTagManager } from "@next/third-parties/google";
import { isAnalyticsIgnored } from "@/lib/analytics";

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;
const gtmId = process.env.NEXT_PUBLIC_GOOGLE_TAG ?? null;
const isProduction = process.env.NODE_ENV === "production";

export default function ConditionalGoogleTagManager() {
  const isClient = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);

  return gtmId && isProduction && isClient && !isAnalyticsIgnored()
    ? <GoogleTagManager gtmId={gtmId} />
    : null;
}
