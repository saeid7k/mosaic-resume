import { type ReactNode, use } from "react";

const delayPromises = new Map<string, Promise<void>>();

function getDelayPromise(id: string, ms: number): Promise<void> {
  if (!delayPromises.has(id)) {
    const promise = new Promise<void>((resolve) => {
      setTimeout(resolve, ms);
    });
    delayPromises.set(id, promise);
  }
  return delayPromises.get(id)!;
}

interface MockDelayProps {
  ms: number;
  id?: string;
  children: ReactNode;
}

export function MockDelay({ ms, id = "default", children }: MockDelayProps) {
  use(getDelayPromise(`${id}-${ms}`, ms));
  return <>{children}</>;
}