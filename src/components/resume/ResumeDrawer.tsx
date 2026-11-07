"use client";

import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import type { ReactElement } from "react";
import Empty from "../customUi/Empty";
import ResizableDrawer from "../customUi/ResizableDrawer";
import { Spinner } from "../ui/spinner";

async function fetchResumeUrl() {
  const { data } = await axios.get<Blob>("/api/resume", {
    responseType: "blob",
  });
  return URL.createObjectURL(data);
}

function ResumePreview() {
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

  return <iframe src={getResumeQuery.data} title="Resume" className="h-full w-full flex-1 border-0" />;
}

type ResumeDrawerProps = {
  trigger: ReactElement;
};

function ResumeDrawer({ trigger }: ResumeDrawerProps) {
  return (
    <ResizableDrawer
      trigger={trigger}
      title="Resume"
      description="Resume Preview"
    >
      <ResumePreview />
    </ResizableDrawer>
  );
}

export default ResumeDrawer;
