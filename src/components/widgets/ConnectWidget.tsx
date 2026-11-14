import WidgetCard from "../containers/WidgetCard";
import SocialLinks from "../profile/SocialLinks";

function ConnectWidget() {
  return (
    <WidgetCard
      title="Connect"
    >
      <SocialLinks showTitle={false} size="xl" fullWidth showSocialNames />
    </WidgetCard>
  );
}

export default ConnectWidget;