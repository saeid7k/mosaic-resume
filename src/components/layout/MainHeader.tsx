'use client';

import { useWindow } from "@/hooks/useWindow";
import { cn } from "cn";
import ThemeButton from "../actions/ThemeButton";
import FlexBox from "../containers/FlexBox";
import ProfileStack from "../profile/ProfileStack";
import SocialLinks from "../profile/SocialLinks";

function MainHeader() {

  const { isScrolled, width: windowWidth } = useWindow();

  const showSocialLinks = windowWidth > 640;

  return (
    <header
      className={cn(
        'border-b py-3 sticky top-0 z-10 bg-background/10 backdrop-blur',
        isScrolled ? "shadow-md" : ""
      )}>
      <FlexBox
        justify="between"
        gap={2}
        className="page-section"
      >
        <ProfileStack />
        <FlexBox>
          {showSocialLinks && <SocialLinks bordered className="h-8" />}
          <ThemeButton />
        </FlexBox>
      </FlexBox>
    </header>
  );
}

export default MainHeader;