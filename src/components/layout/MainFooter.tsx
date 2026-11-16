import BIO from "@/constants/bio";
import CONFIGS from "@/constants/configs";
import { Divider } from "antd";
import { io } from "next/cache";
import { Suspense } from "react";
import FlexBox from "../containers/FlexBox";

const currentYear = async () => {
  await io();
  return new Date().getFullYear();
}

function MainFooter() {
  return (
    <footer className="border-t py-3 text-sm">
      <FlexBox
        justify="between"
        className="page-section flex-col lg:flex-row"
      >
        <div>&copy; <Suspense fallback={'2026'}>{currentYear()}</Suspense> {BIO.formalName}. All rights reserved.</div>
        <FlexBox gap={0}>
          <div>Built with Next.js</div>
          <Divider orientation="vertical" />
          <div>
            <span>View </span>
            <a
              href={CONFIGS.app.repository}
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              {CONFIGS.app.name}
            </a>
            <span> on GitHub</span>
          </div>
        </FlexBox>
      </FlexBox>
    </footer>
  );
}

export default MainFooter;