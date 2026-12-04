import type { Metadata } from "next";
import ExcludeMeSetter from "@/components/analytics/ExcludeMeSetter";
import { Alert, AlertDescription, AlertTitle } from "@/components/reui/alert";
import { CircleCheckIcon } from "lucide-react";

export const metadata: Metadata = {
  title: "Exclude me",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function ExcludeMePage() {
  return (
    <div className="p-10">
      <ExcludeMeSetter />

      <Alert variant="success"
        className="self-center justify-self-center w-max"
      >
        <CircleCheckIcon />
        <AlertTitle>Success!</AlertTitle>
        <AlertDescription>
          Analytics are now disabled for this browser.
        </AlertDescription>
      </Alert>
    </div>
  )
}
