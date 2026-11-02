import { PackageOpen, TriangleAlert } from "lucide-react";
import FlexBox from "../containers/FlexBox";

type EmptyProps = {
  variant?: 'empty' | 'error';
  message?: string;
};

function Empty({
  variant = 'empty',
  message
}: EmptyProps) {

  function renderIcon() {
    switch (variant) {
      case 'error':
        return <TriangleAlert size={40} strokeWidth={1} />;
      case 'empty':
      default:
        return <PackageOpen size={40} strokeWidth={1} />;
    }
  }

  function renderMessage() {
    if (message) return message;
    switch (variant) {
      case 'error':
        return "An error occurred";
      case 'empty':
      default:
        return "Not available";
    }
  }

  return (
    <FlexBox
      direction="col"
      align={"center"}
      className="flex-1 items-center justify-center text-muted-foreground"
    >
      {renderIcon()}
      <p className="text-sm text-muted-foreground">{renderMessage()}</p>
    </FlexBox>
  );
}

export default Empty;