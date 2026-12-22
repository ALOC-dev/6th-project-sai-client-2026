import { QueryClient } from "@tanstack/react-query";

import { ApiError } from "./client";

const MAX_RETRIES = 2;

/**
 * 앱 전체에서 하나만 쓰는 QueryClient.
 * `_layout.tsx`의 Provider와 로그아웃 시 캐시 비우기(`queryClient.clear()`)가 같은 인스턴스를 쓴다.
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // 4xx는 다시 보내도 결과가 같으므로 재시도하지 않는다. 401 재발급은 client가 처리한다.
      retry: (failureCount, error) => {
        if (error instanceof ApiError && error.status >= 400 && error.status < 500) {
          return false;
        }
        return failureCount < MAX_RETRIES;
      },
    },
  },
});
