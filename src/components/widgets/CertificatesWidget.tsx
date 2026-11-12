'use client';

import RESUME from "@/constants/resume";
import WidgetCard from "../containers/WidgetCard";
import Image from "next/image";

function CertificatesWidget() {

  return (
    <WidgetCard
      title="Certificates"
      expandable
      collapsedHeight={170}
    >
      <div className="flex flex-col gap-3">
        {RESUME.certificates.map((certificate, index) => (
          <div
            key={index}
            className="grid grid-cols-[auto_1fr] gap-2"
          >
            {certificate.logo ? (
              <Image
                src={certificate.logo ?? ""}
                alt={certificate.name}
                width={40}
                height={40}
                className="dark:brightness-0 dark:invert"
              />
            ) : (
              <div className="border" style={{ width: 40, height: 40 }} />
            )}
            <div>
              <div>{certificate.name}</div>
              <div className="text-sm font-extralight text-muted-foreground">
                <a
                  href={certificate.url} target="_blank" rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-link-hover"
                >
                  {certificate.issuer}
                </a>
                <span>, {certificate.date}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </WidgetCard>
  )
}

export default CertificatesWidget;