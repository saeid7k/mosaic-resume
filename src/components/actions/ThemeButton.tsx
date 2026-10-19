'use client';

import { Moon } from "lucide-react";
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
      return <Moon strokeWidth={1.5} />;
    }
    return <Moon strokeWidth={1.5} />;
  };

  const tooltipText = theme === "dark" ? "Dark Mode" : "Light Mode";

  return (
    <Tooltip>
      <TooltipTrigger delay={1000}>
        <Button
          variant={"outline"}
          size={"icon"}
          onClick={handleThemeToggle}
        >
          {iconRender()}
        </Button>
      </TooltipTrigger>
      <TooltipContent>{tooltipText}</TooltipContent>
    </Tooltip>
  );
}

export default ThemeButton;