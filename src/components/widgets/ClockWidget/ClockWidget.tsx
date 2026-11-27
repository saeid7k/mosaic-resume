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

  const dayPeriod = now
    ? new Intl.DateTimeFormat("en-US", { timeZone, hour: "numeric", hour12: true })
        .formatToParts(now)
        .find((part) => part.type === "dayPeriod")?.value
    : null;
  
    const difference = now
    ? getTimezoneDifference(now, Intl.DateTimeFormat().resolvedOptions().timeZone, timeZone)
    : null;

  return (
    <WidgetCard
      title="My Time"
      className="my-time"
      action={
        <div className="text-ghost font-mono tracking-wider">{timeZone.split("/")[1].toUpperCase()}</div>
      }
    >
      <div className="flex flex-col items-center gap-3 py-2">
        {now ? (
          <div className="relative size-[120px]">
            <Clock
              value={getClockTime(now, timeZone)}
              size={120}
              hourHandLength={40}
              hourHandWidth={2}
              minuteHandWidth={1}
              hourMarksWidth={1}
              hourMarksLength={15}
              minuteMarksWidth={1}
              className='z-1'
            />
            {dayPeriod && (
              <span className="absolute left-1/2 top-5 -translate-x-1/2 text-ghost tracking-wider">
                {dayPeriod}
              </span>
            )}
          </div>
        ) : (
          <div className="size-40" aria-label="Loading clock" />
        )}
        {difference && <Badge variant="secondary" className="text-center font-light">{difference}</Badge>}
      </div>
    </WidgetCard>
  );
}
