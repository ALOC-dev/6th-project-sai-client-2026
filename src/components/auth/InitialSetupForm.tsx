import { useState } from "react";
import { Keyboard, KeyboardAvoidingView, ScrollView, StyleSheet, Text, View } from "react-native";

import AppButton from "@/components/common/AppButton";
import AppInput from "@/components/common/AppInput";
import { theme } from "@/constants/theme";
import { useNicknameCheck } from "@/hooks/useNicknameCheck";
import { isValidNickname, isValidStudentId, STUDENT_ID_LENGTH } from "@/utils/profileValidation";

import DepartmentField from "./DepartmentField";
import DepartmentSheet from "./DepartmentSheet";

const NICKNAME_RULE = "2~10자의 한글, 영문, 숫자";
const STUDENT_ID_RULE = `숫자 ${STUDENT_ID_LENGTH}자리`;

export type InitialSetupValues = {
  nickname: string;
  studentId: string;
  department: string;
};

type InitialSetupFormProps = {
  onSubmit: (values: InitialSetupValues) => void;
  submitting: boolean;
  /** 저장 실패 문구. 닉네임 중복은 닉네임 필드에 따로 표시한다. */
  submitError?: string;
};

export default function InitialSetupForm({
  onSubmit,
  submitting,
  submitError,
}: InitialSetupFormProps) {
  const [nickname, setNickname] = useState("");
  const [studentId, setStudentId] = useState("");
  const [department, setDepartment] = useState<string | null>(null);
  // 입력하는 도중에는 오류를 띄우지 않고, 필드를 벗어난 뒤부터 보여 준다.
  const [nicknameTouched, setNicknameTouched] = useState(false);
  const [nicknameFocused, setNicknameFocused] = useState(false);
  const [studentIdTouched, setStudentIdTouched] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

  const trimmedNickname = nickname.trim();
  const nicknameValid = isValidNickname(trimmedNickname);
  const studentIdValid = isValidStudentId(studentId);

  // 글자마다 요청하지 않도록 필드를 벗어났을 때만 확인한다. 확인에 실패해도 저장할 때 서버가 다시 검사한다.
  const nicknameCheck = useNicknameCheck(
    trimmedNickname,
    nicknameTouched && !nicknameFocused && nicknameValid,
  );
  const nicknameTaken = nicknameCheck.data?.available === false;

  let nicknameError: string | undefined;
  if (nicknameTaken) nicknameError = "이미 사용 중인 닉네임이에요.";
  else if (nicknameTouched && trimmedNickname !== "" && !nicknameValid)
    nicknameError = `${NICKNAME_RULE}로 입력해 주세요.`;

  return (
    <>
      <KeyboardAvoidingView behavior="padding" style={styles.container}>
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.header}>
            <Text accessibilityRole="header" style={styles.title}>
              초기 설정
            </Text>
            <Text style={styles.subtitle}>사이에서 사용할 정보를 알려주세요</Text>
          </View>
          <View style={styles.fields}>
            <AppInput
              label="닉네임"
              placeholder="닉네임을 입력해 주세요"
              helperText={NICKNAME_RULE}
              error={nicknameError}
              value={nickname}
              onChangeText={setNickname}
              onFocus={() => setNicknameFocused(true)}
              onBlur={() => {
                setNicknameTouched(true);
                setNicknameFocused(false);
              }}
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="done"
            />
            <AppInput
              label="학번"
              placeholder="예) 2021920000"
              helperText={STUDENT_ID_RULE}
              error={
                studentIdTouched && studentId !== "" && !studentIdValid
                  ? `${STUDENT_ID_RULE}로 입력해 주세요.`
                  : undefined
              }
              value={studentId}
              onChangeText={(text) => setStudentId(text.replace(/[^0-9]/g, ""))}
              onBlur={() => setStudentIdTouched(true)}
              keyboardType="number-pad"
              maxLength={STUDENT_ID_LENGTH}
            />
            <DepartmentField
              value={department}
              expanded={sheetOpen}
              onPress={() => {
                Keyboard.dismiss();
                setSheetOpen(true);
              }}
            />
          </View>
        </ScrollView>
        <View style={styles.footer}>
          {submitError ? (
            <Text accessibilityLiveRegion="polite" style={styles.submitError}>
              {submitError}
            </Text>
          ) : null}
          <AppButton
            title={submitting ? "저장 중…" : "시작하기"}
            disabled={
              submitting ||
              !nicknameValid ||
              nicknameTaken ||
              !studentIdValid ||
              department === null
            }
            onPress={() => {
              if (department === null) return;
              onSubmit({ nickname: trimmedNickname, studentId, department });
            }}
            style={styles.submit}
          />
        </View>
      </KeyboardAvoidingView>
      <DepartmentSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        selected={department}
        onSelect={(next) => {
          setDepartment(next);
          setSheetOpen(false);
        }}
      />
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { flex: 1 },
  content: {
    paddingTop: 54,
    paddingHorizontal: theme.spacing.gutter,
    paddingBottom: theme.spacing.gutter,
    gap: 46,
  },
  header: { gap: 7 },
  title: { fontFamily: theme.font.bold, fontSize: 28, lineHeight: 40, color: "#24352C" },
  subtitle: { ...theme.typography.body, color: theme.colors.textSecondary },
  fields: { gap: 24 },
  footer: { paddingHorizontal: theme.spacing.gutter, paddingVertical: 14, gap: theme.spacing.md },
  submitError: { ...theme.typography.small, color: theme.colors.fieldError, textAlign: "center" },
  submit: { minHeight: 52 },
});
