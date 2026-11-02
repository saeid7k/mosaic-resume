"use client";

import { Download, Eye } from "lucide-react";
import FlexBox from "../containers/FlexBox";
import WidgetCard from "../containers/WidgetCard";
import { Button } from "../ui/button";
import { downloadUrl } from "@/Utils/downloadHelper";
import { toast } from "../ui/toast";
import ResumeDrawer from "../Resume/ResumeDrawer";
import BIO from "@/constants/bio";

function ResumeWidget() {

  const fileName = `Resume - ${BIO.fullname}.pdf`

  function handleDownload() {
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
    });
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
        >
          <Download />
          <span>Download</span>
        </Button>
      </FlexBox>
    </WidgetCard>
  )
}

export default ResumeWidget;