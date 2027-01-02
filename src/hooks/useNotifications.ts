import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { getNotifications, mockRespondFriendRequest } from "@/api/notifications";
import { notificationsKeys } from "@/api/queryKeys";
import type { Id } from "@/types/common";

export function useNotifications() {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: notificationsKeys.list,
    queryFn: getNotifications,
  });

  const respondMutation = useMutation({
    mutationFn: ({ friendRequestId, accept }: { friendRequestId: Id; accept: boolean }) =>
      mockRespondFriendRequest(friendRequestId, accept),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: notificationsKeys.all,
      });
    },
  });

  const notifications = query.data?.notifications ?? [];

  const friendRequests = notifications.filter(
    (notification) =>
      notification.type === "FRIEND_REQUEST" && notification.requestStatus === "PENDING",
  );

  const generalNotifications = notifications.filter(
    (notification) =>
      notification.type !== "FRIEND_REQUEST" || notification.requestStatus !== "PENDING",
  );

  return {
    friendRequests,
    generalNotifications,
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: query.refetch,
    respondFriendRequest: respondMutation.mutate,
    isResponding: respondMutation.isPending,
    isRespondError: respondMutation.isError,
  };
}
