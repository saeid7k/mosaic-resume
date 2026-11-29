"use client";

import { useWindow } from "@/hooks/useWindow";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import dynamic from "next/dynamic";
import type { ReactElement } from "react";
import FlexBox from "../containers/FlexBox";
import Empty from "../customUi/Empty";
import ResizableDrawer from "../customUi/ResizableDrawer";
import { Button } from "../ui/button";
import { Spinner } from "../ui/spinner";

const MobileResumePreview = dynamic(() => import("../customUi/PdfPreview"), {
  ssr: false,
  loading: () => (
    <div className="flex flex-1 items-center justify-center">
      <Spinner className="size-10" />
    </div>
  ),
});

async function fetchResumeUrl() {
  const { data } = await axios.get<Blob>("/api/resume", {
    responseType: "blob",
  });
  return URL.createObjectURL(data);
}

function ResumePreview() {
  
  const { isMobile } = useWindow();

  const getResumeQuery = useQuery({
    queryKey: ["resume"],
    queryFn: fetchResumeUrl,
    staleTime: Infinity,
    retry: false,
  });

  if (getResumeQuery.isPending) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <Spinner className="size-10" />
      </div>
    );
  }

  if (getResumeQuery.isError) {
    return (
      <Empty variant="error" message="Failed to load resume" />
    );
  }

  return isMobile ? (
    <MobileResumePreview url={getResumeQuery.data} />
  ) : (
    <iframe src={getResumeQuery.data} title="Resume" className="h-full w-full flex-1 border-0" />
  );
}

type ResumeDrawerProps = {
  trigger: ReactElement;
};

function ResumeDrawer({ trigger }: ResumeDrawerProps) {
  return (
    <ResizableDrawer
      trigger={trigger}
      title={<span className="flex justify-between items-center gap-1 flex-wrap pe-7">
        <span>Resume</span>
        <Button
          variant="secondary"
          size={"sm"}
          onClick={() => window.open('/api/resume?inline=1', "_blank")}
        >
          Open in new tab
        </Button>
      </span>}
      description="Resume Preview"
    >
      <ResumePreview />
    </ResizableDrawer>
  );
}

export default ResumeDrawer;
