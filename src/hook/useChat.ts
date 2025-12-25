import { useEffect, useRef, useState } from "react";
import * as signalR from "@microsoft/signalr";
import { ChatService } from "../services/chatService";
import type { MessageChat } from "../types/message";
import type { UserProfile } from "../types/UserInfo";

export const useChat = (userId: string) => {
  const [messages, setMessages] = useState<MessageChat[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const connectionRef = useRef<signalR.HubConnection | null>(null);

  // Load tin nhắn khi vào trang
  const fetchMessages = async () => {
    try {
      const res = await ChatService.getMessagesByUser(userId);
      setMessages(res.data);
    } catch (error) {
      console.error("Error fetching messages:", error);
    }
  };

  // Gửi tin nhắn qua API (controller sẽ phát lại qua SignalR)
  const sendMessage = async (receiverId: string, user: UserProfile) => {
    try {
      const message: MessageChat = {
        messageId: "ephuocancut", // server sẽ generate ID
        senderId: user.userName,
        receiverId,
        content: newMessage,
        isRead: false,
        roomRequestId: null,
        roommateRequestId: null,
      };

      await ChatService.sendMessage(message);
      setNewMessage("");
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  // Khởi tạo kết nối SignalR khi có userId
  useEffect(() => {
    if (!userId) return;

    const connection = new signalR.HubConnectionBuilder()
      .withUrl("/chatHub", {
        accessTokenFactory: () => localStorage.getItem("accessToken") || "",
      })
      .withAutomaticReconnect()
      .build();

    connection.start().then(() => {
      console.log("✅ SignalR connected");
      connection.invoke("JoinChat", userId);
    });

    const handleReceive = (msg: MessageChat) => {
      if (!msg.messageId || msg.messageId === "null") return;

      console.log("Received message:", msg);
      msg.sentAt = new Date().toISOString(); // Thêm thời gian gửi tạm thời
      setMessages((prev) => {
        const isDuplicate = prev.some((m) => m.messageId === msg.messageId);
        return isDuplicate ? prev : [...prev, msg];
      });
    };

    connection.on("ReceiveMessage", handleReceive);

    connectionRef.current = connection;

    return () => {
      console.log("🧹 Cleaning up SignalR connection");
      connection.off("ReceiveMessage", handleReceive); // 💥 BẮT BUỘC phải gỡ listener đúng
      connection
        .stop()
        .catch((err) => console.error("Error stopping connection", err));
    };
  }, [userId]);

  // Load tin nhắn ban đầu
  useEffect(() => {
    fetchMessages();
  }, [userId]);

  return {
    messages,
    newMessage,
    setNewMessage,
    sendMessage,
  };
};
