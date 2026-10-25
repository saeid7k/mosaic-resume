'use client';

import { useWindow } from "@/hooks/useWindow";
import { cn } from "cn";
import ThemeButton from "../actions/ThemeButton";
import FlexBox from "../containers/FlexBox";
import ProfileStack from "../Profile/ProfileStack";

function MainHeader() {

  const { isScrolled } = useWindow();

  return (
    <header
      className={cn(
        'border-b py-3 sticky top-0 z-10 bg-background/10 backdrop-blur',
        isScrolled ? "shadow-md" : ""
      )}>
      <FlexBox
        justify="between"
        className="page-section"
      >
        <ProfileStack />
        <FlexBox>
          <ThemeButton />
        </FlexBox>
      </FlexBox>
    </header>
  );
}

export default MainHeader;