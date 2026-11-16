'use client';

import BIO from "@/constants/bio";
import FlexBox from "../containers/FlexBox";

function MainFooter() {
  return (
    <footer className="border-t py-3 text-sm">
      <FlexBox
        justify="between"
        className="page-section"
      >
        <div>&copy; {new Date().getFullYear()} {BIO.formalName}. All rights reserved.</div>
      </FlexBox>
    </footer>
  );
}

export default MainFooter;