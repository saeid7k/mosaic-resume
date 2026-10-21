import IMAGES from "@/constants/images";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import BIO from "@/constants/bio";
import FlexBox from "../containers/FlexBox";

function ProfileStack() {
  return (
    <FlexBox gap={2}>
      <Avatar size="lg">
        <AvatarImage
          src={IMAGES.avatar}
          alt={BIO.fullname}
        />
        <AvatarFallback>SK</AvatarFallback>
      </Avatar>
      <FlexBox direction="col" gap={0}>
        <div className="font-mono">{BIO.fullname}</div>
        <div className="text-xs font-mono text-light-foreground">{BIO.title}</div>
      </FlexBox>
    </FlexBox>
  );
}

export default ProfileStack;