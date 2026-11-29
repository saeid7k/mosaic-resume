"use client";

import {
  useRef,
  useState,
  type PointerEvent,
  type ReactElement,
  type ReactNode,
} from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";
import { cn } from "cn";

type ResizableDrawerProps = {
  trigger: ReactElement;
  title: string | ReactNode;
  description?: string;
  children: ReactNode;
  minWidth?: number;
  defaultClassName?: string;
};

function ResizableDrawer({
  trigger,
  title,
  description,
  children,
  minWidth = 320,
  defaultClassName = "!w-full !max-w-[800px]",
}: ResizableDrawerProps) {
  const [width, setWidth] = useState<number | null>(null);
  const dragging = useRef(false);

  function handlePointerDown(e: PointerEvent<HTMLDivElement>) {
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function handlePointerMove(e: PointerEvent<HTMLDivElement>) {
    if (!dragging.current) return;
    setWidth(
      Math.min(window.innerWidth, Math.max(minWidth, window.innerWidth - e.clientX)),
    );
  }

  function handlePointerUp(e: PointerEvent<HTMLDivElement>) {
    dragging.current = false;
    e.currentTarget.releasePointerCapture(e.pointerId);
  }

  return (
    <Sheet>
      <SheetTrigger render={trigger} />
      <SheetContent
        className={cn(
          width === null ? defaultClassName : "!max-w-full",
          'gap-0 duration-300'
        )}
        style={width === null ? undefined : { width }}
      >
        <div
          role="separator"
          aria-orientation="vertical"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          className="absolute inset-y-0 left-0 z-10 w-1.5 cursor-col-resize touch-none transition-colors hover:bg-border active:bg-border"
        />
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          {description && (
            <SheetDescription className="sr-only">{description}</SheetDescription>
          )}
        </SheetHeader>
        {children}
      </SheetContent>
    </Sheet>
  );
}

export default ResizableDrawer;
