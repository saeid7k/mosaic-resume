"use client";

import BIO from "@/constants/bio";
import CONFIGS from "@/constants/configs";
import IMAGES from "@/constants/images";
import { cn } from "cn";
import { io } from "next/cache";
import Image from "next/image";
import { Suspense, useState } from "react";
import AnimatedContainer from "../containers/AnimatedContainer";
import FlexBox from "../containers/FlexBox";
import { buttonVariants } from "../ui/button";

const currentYear = async () => {
  await io();
  return new Date().getFullYear();
}

function MainFooter() {

  const [githubHovered, setGithubHovered] = useState(false);

  return (
    <footer className="border-t py-3 text-sm">
      <FlexBox
        justify="between"
        className="page-section flex-col lg:flex-row font-light"
      >
        <div>&copy; <Suspense fallback={'2026'}>{currentYear()}</Suspense> {BIO.formalName}. All rights reserved.</div>
        <FlexBox gap={0}>
          <FlexBox>
            <span>View</span>
            <AnimatedContainer condition={githubHovered} type="expandHorizontal" speed="slower">
              <span className="whitespace-nowrap font-semibold">the source code</span>
            </AnimatedContainer>
            <a
              href={CONFIGS.app.repository}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "outline", size: "xs" }),
                'text-foreground'
              )}
              onMouseEnter={() => setGithubHovered(true)}
              onMouseLeave={() => setGithubHovered(false)}
            >
              <Image
                src={IMAGES.brands.github}
                alt=""
                className="w-4 h-4 dark:invert"
              />
              {CONFIGS.app.name}
            </a>
            <span>on GitHub</span>
          </FlexBox>
        </FlexBox>
      </FlexBox>
    </footer>
  );
}

export default MainFooter;