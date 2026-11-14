'use client';

import { Moon, Sun } from "lucide-react";
import { Button } from "../ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

function ThemeButton() {

  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  function handleThemeToggle() {
    setTheme(theme === "dark" ? "light" : "dark");
  }

  const iconRender = () => {
    if (mounted && theme === "dark") {
      return <Sun />;
    }
    return <Moon />;
  };

  const tooltipText = mounted && theme === "dark" ? "Light Mode" : "Dark Mode";

  return (
    <Tooltip>
      <TooltipTrigger
        delay={1000}
        render={
          <Button
            variant={"outline"}
            size={"icon"}
            onClick={handleThemeToggle}
          >
            {iconRender()}
          </Button>
        }
      />
      <TooltipContent>{tooltipText}</TooltipContent>
    </Tooltip>
  );
}

export default ThemeButton;