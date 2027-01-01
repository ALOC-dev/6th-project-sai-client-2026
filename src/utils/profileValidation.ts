/** 회원정보 수정 API의 입력 규칙. 닉네임은 앞뒤 공백을 뺀 값으로 검사한다. */

const NICKNAME_PATTERN = /^[가-힣a-zA-Z0-9]{2,10}$/;
const STUDENT_ID_PATTERN = /^[0-9]{10}$/;

export const STUDENT_ID_LENGTH = 10;

export function isValidNickname(nickname: string): boolean {
  return NICKNAME_PATTERN.test(nickname);
}

export function isValidStudentId(studentId: string): boolean {
  return STUDENT_ID_PATTERN.test(studentId);
}
