export interface MessageChat {
  messageId: string;
  receiverId: string;
  senderId: string;
  content: string;
  isRead: boolean;
  roomRequestId: string | null;
  roommateRequestId: string | null;
  sentAt?: string; // <-- tự thêm tạm bên FE
}
