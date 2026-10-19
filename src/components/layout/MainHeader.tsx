import ThemeButton from "../actions/ThemeButton";
import FlexBox from "../containers/FlexBox";
import ProfileStack from "../Profile/ProfileStack";

function MainHeader() {
  return (
    <header className="page-section border-b py-3">
      <FlexBox justify="between">
        <ProfileStack />
        <FlexBox>
          <ThemeButton />
        </FlexBox>
      </FlexBox>
    </header>
  );
}

export default MainHeader;