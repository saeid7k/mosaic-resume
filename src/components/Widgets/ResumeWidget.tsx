"use client";

import BIO from "@/constants/bio";
import { downloadUrl } from "@/Utils/downloadHelper";
import { ChevronDownIcon, Download, Eye, Mail } from "lucide-react";
import { useState } from "react";
import FlexBox from "../containers/FlexBox";
import WidgetCard from "../containers/WidgetCard";
import ResumeDrawer from "../Resume/ResumeDrawer";
import { Button } from "../ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../ui/collapsible";
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "../ui/input-group";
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
      <FlexBox direction="col" gap={2}>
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
        
        <Collapsible className="rounded-md data-open:bg-muted w-full">
          <CollapsibleTrigger
            render={
              <Button variant="outline" className="w-full">
                <Mail />
                Receive via email
                <ChevronDownIcon className="ml-auto group-data-panel-open/button:rotate-180" />
              </Button>
            }
          />
          <CollapsibleContent className="flex flex-col items-start gap-2 p-2 text-sm">
            <InputGroup className="w-full bg-light rounded-sm">
              <InputGroupInput placeholder="Type your email address" />
              <InputGroupAddon align="inline-end">
                <InputGroupButton variant="default" >Send</InputGroupButton>
              </InputGroupAddon>
            </InputGroup>
          </CollapsibleContent>
        </Collapsible>
      </FlexBox>
    </WidgetCard>
  )
}

export default ResumeWidget;