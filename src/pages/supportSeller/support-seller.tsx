// Updated SupportSeller.tsx with SignalR real-time chat and icon support

import React, { useEffect, useRef, useState } from "react"
import {
    Layout,
    List,
    Avatar,
    Button,
    Typography,
    Space, Tooltip,
    Input
} from "antd"
import EmojiPicker, { EmojiStyle } from 'emoji-picker-react';
import { SendOutlined, UserOutlined } from "@ant-design/icons"
import type { UserProfile } from "../../types/UserInfo"
import type { MessageChat } from "../../types/message"
import { UserService } from "../../services/userService"
import { ChatService } from "../../services/chatService"
import { SmileOutlined } from "@ant-design/icons"
import { useChat } from "../../hook/useChat"

const { Sider, Content } = Layout
const { Text, Title } = Typography

const { TextArea } = Input;

interface ChatUser extends UserProfile {
    lastMessage: string
    timestamp: string
}

export default function SupportSeller() {
    const [currentUser, setCurrentUser] = useState<UserProfile | null>(null)
    const [userList, setUserList] = useState<ChatUser[]>([])
    const [selectedUser, setSelectedUser] = useState<UserProfile | null>(null)
    const messagesEndRef = useRef<HTMLDivElement | null>(null);
    const {
        messages,
        newMessage,
        setNewMessage,
        sendMessage,
    } = useChat(selectedUser?.userName || "")

    const [showEmojiPicker, setShowEmojiPicker] = useState(false);


    useEffect(() => {
        UserService.getCurrentUser().then(setCurrentUser)
    }, [])

    useEffect(() => {
        if (!currentUser) return
        ChatService.getConversations().then((res) => {
            const convos = res.data
            const usersMap: { [key: string]: MessageChat } = {}

            convos.forEach((msg) => {
                const otherId =
                    msg.senderId === currentUser.userName
                        ? msg.receiverId
                        : msg.senderId
                if (!usersMap[otherId]) {
                    usersMap[otherId] = msg
                }
            })

            const userIds = Object.keys(usersMap)
            Promise.all(
                userIds.map((id) => UserService.getUserByUsername(id))
            ).then((users) => {
                const enrichedUsers: ChatUser[] = users.map((user) => ({
                    ...user,
                    lastMessage: usersMap[user.userName]?.content || "",
                    timestamp: usersMap[user.userName]?.sentAt || "",
                }))
                setUserList(enrichedUsers)
            })
        })
    }, [currentUser])

    const handleUserSelect = (user: ChatUser) => {
        setSelectedUser(user)
    }



    useEffect(() => {
        if (messagesEndRef.current) {
            const scrollDiv = messagesEndRef.current;
            scrollDiv.scrollTop = scrollDiv.scrollHeight;
        }
    }, [messages]);


    const handleSendMessage = async () => {
        if (!newMessage.trim() || !selectedUser) return
        await sendMessage(selectedUser.userName, currentUser!)
    }

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    return (
        <div className="h-max-screen">
            <Layout style={{ height: "90vh" }}>
                <Sider width={350} style={{ background: "#fff", borderRight: "1px solid #f0f0f0", display: "flex", flexDirection: "column" }}>
                    <div style={{ padding: 16, borderBottom: "1px solid #f0f0f0" }}>
                        <Title level={4}>Tin nhắn</Title>
                    </div>
                    <List
                        dataSource={userList}
                        renderItem={(user) => (
                            <List.Item
                                onClick={() => handleUserSelect(user)}
                                style={{
                                    cursor: "pointer",
                                    backgroundColor:
                                        selectedUser?.userName === user.userName ? "#f6ffed" : "transparent",
                                    borderLeft:
                                        selectedUser?.userName === user.userName
                                            ? "3px solid #52c41a"
                                            : "3px solid transparent",
                                }}
                            >
                                <List.Item.Meta
                                    avatar={<Avatar src={user.avtImage} icon={<UserOutlined />} size={48} />}
                                    title={
                                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                                            <Text strong>{user.fullName}</Text>
                                            <Text type="secondary" style={{ fontSize: 12 }}>
                                                {user.timestamp &&
                                                    new Date(user.timestamp).toLocaleTimeString("vi-VN", {
                                                        hour: "2-digit",
                                                        minute: "2-digit",
                                                    })}
                                            </Text>
                                        </div>
                                    }
                                    description={<Text type="secondary" ellipsis>{user.lastMessage}</Text>}
                                />
                            </List.Item>
                        )}
                    />
                </Sider>

                <Content style={{ display: "flex", flexDirection: "column" }}>
                    {selectedUser ? (
                        <>
                            <div style={{ padding: "16px 24px", borderBottom: "1px solid #f0f0f0", background: "#fff" }}>
                                <Space>
                                    <Avatar src={selectedUser.avtImage} icon={<UserOutlined />} size={40} />
                                    <div>
                                        <Title level={5} style={{ margin: 0 }}>{selectedUser.fullName}</Title>
                                        <Text type="secondary" style={{ fontSize: 12 }}>
                                            {selectedUser.flagActive ? "\u0110ang ho\u1ea1t \u0111\u1ed9ng" : "Kh\u00f4ng ho\u1ea1t \u0111\u1ed9ng"}
                                        </Text>
                                    </div>
                                </Space>
                            </div>

                            <div style={{ flex: 1, padding: "16px 24px", overflowY: "auto", background: "#fafafa" }}
                                ref={messagesEndRef}>
                                <Space direction="vertical" style={{ width: "100%" }} size="middle">
                                    {currentUser && messages.map((msg) => {

                                        const isMe = msg.receiverId !== currentUser.userName;
                                        const senderLabel = isMe ? "Bạn" : selectedUser?.fullName || "Đối phương";

                                        return (
                                            <div
                                                key={msg.messageId}
                                                style={{
                                                    display: "flex",
                                                    justifyContent: isMe ? "flex-end" : "flex-start",
                                                }}
                                            >
                                                <div
                                                    style={{
                                                        maxWidth: "70%",
                                                        padding: "8px 12px",
                                                        borderRadius: 18,
                                                        backgroundColor: isMe ? "#1890ff" : "#fff",
                                                        color: isMe ? "#fff" : "#000",
                                                        boxShadow: "0 1px 2px rgba(0,0,0,0.1)",
                                                    }}
                                                >
                                                    <div style={{
                                                        fontWeight: 600,
                                                        fontSize: 12,
                                                        marginBottom: 4,
                                                        color: isMe ? "#e0e0e0" : "#555",
                                                    }}>
                                                        {senderLabel}
                                                    </div>
                                                    <div>{msg.content}</div>
                                                    <div style={{
                                                        fontSize: 11,
                                                        opacity: 0.7,
                                                        marginTop: 4,
                                                        textAlign: "right",
                                                    }}>
                                                        {msg.sentAt &&
                                                            new Date(msg.sentAt).toLocaleTimeString("vi-VN", {
                                                                hour: "2-digit",
                                                                minute: "2-digit",
                                                            })}
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}



                                </Space>
                            </div>

                            <div className="border-t p-3 bg-white">
                                <div className="flex gap-2 items-end">
                                    <TextArea
                                        placeholder="Nhập tin nhắn..."
                                        value={newMessage}
                                        onChange={(e) => setNewMessage(e.target.value)}
                                        onKeyPress={handleKeyPress}
                                        autoSize={{ minRows: 1, maxRows: 3 }}
                                        className="flex-1 rounded-xl border-gray-200"
                                    />
                                    <div className="relative flex items-center gap-1">
                                        <Tooltip title="Emoji">
                                            <Button
                                                type="text"
                                                size="small"
                                                icon={<SmileOutlined />}
                                                className="text-gray-500 hover:text-blue-500 rounded-full"
                                                onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                                            />
                                        </Tooltip>
                                        {showEmojiPicker && (
                                            <div className="absolute bottom-12 right-0 z-50">
                                                <EmojiPicker
                                                    emojiStyle={EmojiStyle.APPLE}
                                                    onEmojiClick={(emojiData) => {
                                                        setNewMessage(prev => prev + emojiData.emoji);
                                                        setShowEmojiPicker(false);
                                                    }}
                                                />
                                            </div>
                                        )}
                                        <Button
                                            type="primary"
                                            size="small"
                                            icon={<SendOutlined />}
                                            onClick={handleSendMessage}
                                            disabled={!newMessage.trim()}
                                            className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 border-0 rounded-full"
                                        >Gửi
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </>
                    ) : (
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", flexDirection: "column" }}>
                            <Avatar size={64} icon={<UserOutlined />} style={{ marginBottom: 16 }} />
                            <Title level={4} type="secondary">Chọn một cuộc trò chuyện</Title>
                            <Text type="secondary">Chọn một người từ danh sách bên trái để bắt đầu chat</Text>
                        </div>
                    )}
                </Content>
            </Layout>
        </div>
    )
}