import instance from "../components/interceptor/axiosInstance";
import type { MessageChat } from "../types/message";

export const ChatService = {
  sendMessage: (msg: MessageChat) => instance.post(`/Chat/send`, msg),
  sendMessageToRoommate: (msg: MessageChat) =>
    instance.post(`/Chat/send-roommate`, msg),
  getMessagesByUser: (userId: string) =>
    instance.get<MessageChat[]>(`/Chat/messages/${userId}`),

  getUnreadMessages: () => instance.get<MessageChat[]>(`/Chat/unread`),

  markAsRead: (messageId: string) => instance.put(`/Chat/read/${messageId}`),

  getConversations: () => instance.get<MessageChat[]>(`/Chat/conversations`),

  getMessageById: (messageId: string) =>
    instance.get<MessageChat>(`/message/${messageId}`),
};
