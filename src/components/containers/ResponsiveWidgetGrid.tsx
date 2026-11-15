"use client";

import { useSyncExternalStore, type ReactNode } from "react";

type Layout = "one" | "two" | "three";

type Widget = {
  id: string;
  order: Record<Layout, number | null>;
  content: ReactNode;
};

const queries = ["(min-width: 40rem)", "(min-width: 64rem)"];

function subscribe(callback: () => void) {
  const mediaQueries = queries.map((query) => window.matchMedia(query));
  mediaQueries.forEach((query) => query.addEventListener("change", callback));
  return () => mediaQueries.forEach((query) => query.removeEventListener("change", callback));
}

function getLayout(): Layout {
  if (window.matchMedia(queries[1]).matches) return "three";
  if (window.matchMedia(queries[0]).matches) return "two";
  return "one";
}

function getServerLayout(): Layout {
  return "three";
}

export default function ResponsiveWidgetGrid({ widgets }: { widgets: Widget[] }) {
  const layout = useSyncExternalStore(subscribe, getLayout, getServerLayout);
  const currentLayout = layout ?? "one";
  const columnCount = currentLayout === "three" ? 3 : currentLayout === "two" ? 2 : 1;
  const columns: Widget[][] = Array.from({ length: columnCount }, () => []);
  const orderedWidgets = widgets
    .flatMap((widget) => {
      const order = widget.order[currentLayout];
      return order === null ? [] : [{ widget, order }];
    })
    .sort((a, b) => a.order - b.order);

  orderedWidgets.forEach(({ widget }, index) => {
    columns[index % columnCount].push(widget);
  });

  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 py-5`}>
      {columns.map((column, index) => (
        <div key={index} className="flex min-w-0 flex-col gap-5">
          {column.map((widget) => (
            <div key={widget.id}>{widget.content}</div>
          ))}
        </div>
      ))}
    </div>
  );
}
