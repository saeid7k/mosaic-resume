import FlexBox from "../containers/FlexBox";
import ProfileStack from "../Profile/ProfileStack";

function MainHeader() {
  return (
    <header className="page-section border-b py-3">
      <FlexBox justify="between">
        <ProfileStack />
        <div>Actions</div>
      </FlexBox>
    </header>
  );
}

export default MainHeader;