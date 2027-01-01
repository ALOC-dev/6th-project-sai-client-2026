import InitialSetupForm from "@/components/auth/InitialSetupForm";
import ScreenContainer from "@/components/common/ScreenContainer";
import { isNicknameTakenError, useUpdateMe } from "@/hooks/useUpdateMe";

/** 저장에 성공하면 라우팅 가드가 탭으로 보내므로 직접 이동하지 않는다. */
export default function InitialSetupScreen() {
  const { mutate, isPending, error } = useUpdateMe();

  return (
    <ScreenContainer>
      <InitialSetupForm
        onSubmit={(values) => mutate(values)}
        submitting={isPending}
        submitError={
          error && !isNicknameTakenError(error)
            ? "저장하지 못했어요. 잠시 후 다시 시도해 주세요."
            : undefined
        }
      />
    </ScreenContainer>
  );
}
