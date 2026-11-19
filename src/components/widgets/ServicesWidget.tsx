"use client";

import RESUME from "@/constants/resume";
import { Bot, Globe, PanelsTopLeft } from "lucide-react";
import WidgetCard from "../containers/WidgetCard";
import { Popover, PopoverContent, PopoverDescription, PopoverTitle, PopoverTrigger } from "../ui/popover";

const serviceIcons = {
  "web-apps": PanelsTopLeft,
  automation: Bot,
  websites: Globe,
};

export default function ServicesWidget() {
  return (
    <WidgetCard title="Services">
      <div className="grid grid-cols-3 gap-2">
        {RESUME.services.map((service) => {
          const Icon = serviceIcons[service.key];

          return (
            <Popover key={service.key}>
              <PopoverTrigger
                className="group flex flex-col items-center gap-2 text-center"
              >
                <span className="flex size-16 items-center justify-center rounded-full border bg-light transition-colors group-hover:bg-muted">
                  <Icon size={30} strokeWidth={1} aria-hidden="true" />
                </span>
                <span className="text-sm leading-tight border-b border-dotted">{service.title}</span>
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
