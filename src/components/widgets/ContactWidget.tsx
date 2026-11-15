import telegramIcon from "@/app/assets/images/brands/telegram.svg";
import whatsappIcon from "@/app/assets/images/brands/whatsapp.svg";
import BIO from "@/constants/bio";
import { Mail } from "lucide-react";
import Image from "next/image";
import WidgetCard from "../containers/WidgetCard";
import { buttonVariants } from "../ui/button";

const IconSizeClass = "size-6 shrink-0";

const contacts = [
  {
    name: "Email",
    value: BIO.email,
    href: `mailto:${BIO.email}`,
    icon: <Mail  className={IconSizeClass} strokeWidth={1.25} />,
    action: "Email",
  },
  {
    name: "WhatsApp",
    value: `@${BIO.messaging.whatsapp}`,
    href: `https://wa.me/${BIO.messaging.whatsapp}`,
    icon: <Image src={whatsappIcon} className={IconSizeClass} alt="WhatsApp" />,
    action: "Chat",
  },
  {
    name: "Telegram",
    value: `@${BIO.messaging.telegram}`,
    href: `https://t.me/${BIO.messaging.telegram}`,
    icon: <Image src={telegramIcon} className={IconSizeClass} alt="Telegram" />,
    action: "Chat",
  },
];

function ContactWidget() {
  return (
    <WidgetCard title="Contact">
      <div className="flex flex-col gap-4">
        {contacts.map(({ name, value, href, icon, action }) => {
          if (!value) return null;
          return (
            <div key={name} className="flex items-center gap-3">
              {icon}
              <div className="min-w-0 flex-1">
                <div className="text-xs text-muted-foreground">{name}</div>
                <div className="break-all text-sm">{value}</div>
              </div>
              <a
                href={href}
                className={buttonVariants({ variant: "secondary", size: "sm" })}
                aria-label={name === "Email" ? "Send email" : `Chat on ${name}`}
                {...(name !== "Email" && { target: "_blank", rel: "noopener noreferrer" })}
              >
                {action}
              </a>
            </div>
          )
        })}
      </div>
    </WidgetCard>
  );
}

export default ContactWidget;
