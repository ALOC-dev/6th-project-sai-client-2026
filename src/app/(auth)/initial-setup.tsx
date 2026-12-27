import InitialSetupForm from "@/components/auth/InitialSetupForm";
import ScreenContainer from "@/components/common/ScreenContainer";

export default function InitialSetupScreen() {
  return (
    <ScreenContainer>
      {/* TODO: 회원정보 수정 API(PATCH /users/me) 연결 */}
      <InitialSetupForm onSubmit={() => {}} />
    </ScreenContainer>
  );
}
