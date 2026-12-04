'use client';

import { useWindow } from "@/hooks/useWindow";
import { cn } from "cn";
import ThemeButton from "../actions/ThemeButton";
import FlexBox from "../containers/FlexBox";
import ShowResponsive from "../containers/ShowResponsive";
import ProfileStack from "../profile/ProfileStack";
import SocialLinks from "../profile/SocialLinks";
import Link from "next/link";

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
        gap={2}
        className="page-section"
      >
        <Link href="/">
          <ProfileStack />
        </Link>
        <FlexBox>
          <ShowResponsive size="sm">
            <SocialLinks bordered className="h-8" />
          </ShowResponsive>
          <ThemeButton />
        </FlexBox>
      </FlexBox>
    </header>
  );
}

export default MainHeader;