"use client";

import RESUME from "@/constants/resume";
import colors from "@/theme/colors";
import { Bot, Globe, PanelsTopLeft } from "lucide-react";
import { useTheme } from "next-themes";
import WidgetCard from "../containers/WidgetCard";
import { Popover, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from "../ui/popover";

const serviceIcons = {
  "web-apps": PanelsTopLeft,
  automation: Bot,
  websites: Globe,
};

const serviceColors = {
  "web-apps": "blue",
  automation: "purple",
  websites: "green",
} as const;

export default function ServicesWidget() {

  const { theme } = useTheme();

  return (
    <WidgetCard title="Services">
      <div className="grid grid-cols-3 gap-2">
        {RESUME.services.map((service) => {
          const Icon = serviceIcons[service.key as keyof typeof serviceIcons] ?? Globe;
          const color = serviceColors[service.key as keyof typeof serviceColors] ?? "gray";

          return (
            <Popover key={service.key}>
              <PopoverTrigger
                className="group flex flex-col items-center gap-2 text-center"
              >
                <span
                  className="flex size-14 items-center justify-center rounded-full border opacity-50 group-hover:opacity-100 transition-opacity"
                  style={{
                    color: colors[color][500],
                    borderColor: colors[color][500],
                    backgroundColor: theme === "dark" ? colors[color][950] : colors[color][50]
                  }}
                >
                  <Icon size={30} strokeWidth={1} aria-hidden="true" />
                </span>
                <span
                  className="text-sm leading-tight border-b border-dotted"
                >{service.title}</span>
              </PopoverTrigger>
              <PopoverContent className="gap-0">
                <PopoverTitle className="mb-1 font-semibold">{service.title}</PopoverTitle>
                <PopoverDescription className="mb-0 text-popover-foreground">{service.description}</PopoverDescription>
              </PopoverContent>
            </Popover>
          );
        })}
      </div>
    </WidgetCard>
  );
}
