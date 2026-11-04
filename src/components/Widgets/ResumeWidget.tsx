"use client";

import BIO from "@/constants/bio";
import { downloadUrl } from "@/Utils/downloadHelper";
import { Download, Eye } from "lucide-react";
import { useState } from "react";
import FlexBox from "../containers/FlexBox";
import WidgetCard from "../containers/WidgetCard";
import ResumeDrawer from "../Resume/ResumeDrawer";
import { Button } from "../ui/button";
import { Spinner } from "../ui/spinner";
import { toast } from "../ui/toast";

function ResumeWidget() {

  const fileName = `Resume - ${BIO.fullname}.pdf`

  const [isDownloading, setIsDownloading] = useState(false);

  function handleDownload() {
    if (isDownloading) return;
    setIsDownloading(true);
    void downloadUrl("/api/resume", fileName, {
      onSuccess: () => {
        toast.add({
          title: "Resume downloaded successfully",
          type: "success",
        });
      },
      onError: () => {
        toast.add({
          title: "Failed to download resume",
          type: "error",
        });
      },
    }).finally(() => setIsDownloading(false));
  }

  return (
    <WidgetCard
      title="Resume"
    >
      <FlexBox gap={2}>
        <ResumeDrawer
          trigger={
            <Button variant="outline">
              <Eye />
              <span>View</span>
            </Button>
          }
        />
        <Button
          variant="outline"
          onClick={handleDownload}
          disabled={isDownloading}
        >
          {isDownloading ? <Spinner /> : <Download />}
          <span>Download</span>
        </Button>
      </FlexBox>
    </WidgetCard>
  )
}

export default ResumeWidget;