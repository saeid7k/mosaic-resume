'use client';

import { Moon, Sun } from "lucide-react";
import { Button } from "../ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";
import { useTheme } from "next-themes";

function ThemeButton() {

  const { theme, setTheme } = useTheme();

  function handleThemeToggle() {
    setTheme(theme === "dark" ? "light" : "dark");
  }

  const iconRender = () => {
    if (theme === "dark") {
      return <Sun />;
    }
    return <Moon />;
  };

  const tooltipText = theme === "dark" ? "Light Mode" : "Dark Mode";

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