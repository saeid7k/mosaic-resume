"use client";

import BIO from "@/constants/bio";
import { sendResumeSchema } from "@/lib/validations/sendResume";
import { downloadUrl } from "@/Utils/downloadHelper";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { ChevronDownIcon, Download, Eye, Mail } from "lucide-react";
import { useMemo, useState } from "react";
import FlexBox from "../containers/FlexBox";
import WidgetCard from "../containers/WidgetCard";
import ResumeDrawer from "../resume/ResumeDrawer";
import { Button } from "../ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "../ui/collapsible";
import { Input } from "../ui/input";
import { Spinner } from "../ui/spinner";
import { toast } from "../ui/toast";

function ResumeWidget() {

  // States

  const [isDownloading, setIsDownloading] = useState(false);
  const [email, setEmail] = useState("");
  const isEmailValid = useMemo(() => sendResumeSchema.validate({ email }), [email]);

  // Query & Mutations
  
  const sendMutation = useMutation({
    mutationFn: (to: string) => axios.post("/api/resume/send", { email: to }),
    onSuccess: () => {
      toast.add({ title: "Resume sent to your email", type: "success" });
      setEmail("");
    },
    onError: (err: { response?: { data?: { error?: string } } }) => {
      toast.add({
        title: err?.response?.data?.error || "Failed to send email",
        type: "error",
      });
    },
  });
  const isSending = sendMutation.isPending;
  
  function handleSend(e: React.SubmitEvent) {
    e.preventDefault();
    if (isSending || !isEmailValid) return;
    sendMutation.mutate(email);
  }

  // Derived States

  const fileName = `Resume - ${BIO.fullname}.pdf`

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
      <div className="flex flex-col gap-2">
        <div className="grid grid-cols-2 gap-2">
          <ResumeDrawer
            trigger={
              <Button variant="outline" className='h-10'>
                <Eye />
                <span>View</span>
              </Button>
            }
          />
          <Button
            variant="outline"
            onClick={handleDownload}
            disabled={isDownloading}
            className='h-10'
          >
            {isDownloading ? <Spinner /> : <Download />}
            <span>Download</span>
          </Button>
        </div>
        
        <Collapsible className="rounded-md data-open:bg-muted">
          <CollapsibleTrigger
            render={
              <Button variant="outline" className="w-full h-10">
                <Mail />
                Receive via email
                <ChevronDownIcon className="ml-auto group-data-panel-open/button:rotate-180" />
              </Button>
            }
          />
          <CollapsibleContent className="flex flex-col items-start gap-2 p-2 text-sm">
            <form className="w-full" onSubmit={handleSend}>
              <FlexBox>
                <Input
                  type="email"
                  placeholder="Type your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isSending}
                  className="bg-light w-auto flex-1"
                />
                <Button type="submit" variant="default" disabled={isSending || !isEmailValid}>
                  {isSending ? <Spinner /> : "Receive"}
                </Button>
              </FlexBox>
            </form>
          </CollapsibleContent>
        </Collapsible>
      </div>
    </WidgetCard>
  )
}

export default ResumeWidget;