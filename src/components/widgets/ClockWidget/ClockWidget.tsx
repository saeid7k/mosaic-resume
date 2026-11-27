"use client";

import CONFIGS from "@/constants/configs";
import { useSyncExternalStore } from "react";
import Clock from "react-clock";
import "react-clock/dist/Clock.css";
import WidgetCard from "../../containers/WidgetCard";
import { Badge } from "../../ui/badge";
import { getClockTime, getTimezoneDifference } from "./clockTime";

function subscribe(callback: () => void) {
  const interval = window.setInterval(callback, 1000);
  return () => window.clearInterval(interval);
}

function getSnapshot() {
  return Math.floor(Date.now() / 1000);
}

function getServerSnapshot() {
  return null;
}

export default function ClockWidget() {
  const timestamp = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const now = timestamp === null ? null : new Date(timestamp * 1000);
  const timeZone = CONFIGS.app.timezone;
  const difference = now
    ? getTimezoneDifference(now, Intl.DateTimeFormat().resolvedOptions().timeZone, timeZone)
    // ? getTimezoneDifference(now, 'Asia/Tehran', timeZone)
    : null;

  return (
    <WidgetCard title="My Time" className="my-time">
      <div className="flex flex-col items-center gap-3 py-2">
        {now ? (
          <Clock
            value={getClockTime(now, timeZone)}
            size={120}
            hourHandLength={40}
            hourHandWidth={2}
            minuteHandWidth={1}
            hourMarksWidth={1}
            hourMarksLength={20}
            minuteMarksWidth={1}
          />
        ) : (
          <div className="size-40" aria-label="Loading clock" />
        )}
        {difference && <Badge variant="secondary" className="h-auto whitespace-normal text-center">{difference}</Badge>}
      </div>
    </WidgetCard>
  );
}
