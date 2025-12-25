
import { useRef, useEffect, useState } from "react";
import {
    Card,
    Input,
    Button,
    Avatar,
    Typography,
    Space,
    Tooltip,
    Badge,
} from "antd";
import {
    SendOutlined,
    SmileOutlined,

    PhoneOutlined,
    UserOutlined,
    CloseOutlined,
    MessageOutlined,
    MinusOutlined,
} from "@ant-design/icons";
import type { UserProfile } from "../../types/UserInfo";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import EmojiPicker, { EmojiStyle } from 'emoji-picker-react';
import { useChat } from "../../hook/useChat";

const { Text } = Typography;
const { TextArea } = Input;

interface ChatBoxProps {
    user: UserProfile;
    seller: UserProfile;
    className?: string;
}

const ChatBoxUser = ({ user, seller, className }: ChatBoxProps) => {
    const { isLoggedIn } = useAuth();
    const navigate = useNavigate();
    const { messages, newMessage, setNewMessage, sendMessage } = useChat('sale');
    const [isMinimized, setIsMinimized] = useState(true);
    const [isClosed, setIsClosed] = useState(true);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const [showEmojiPicker, setShowEmojiPicker] = useState(false);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSendMessage = () => {
        if (newMessage.trim()) {
            sendMessage(seller.userName, user);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };


    useEffect(() => {
        if (!isLoggedIn) {
            navigate("/");
        } else {
            setIsClosed(false);
        }
    }, [isLoggedIn]);

    const handleMinimize = () => setIsMinimized(true);
    const handleMaximize = () => setIsMinimized(false);
    const handleClose = () => setIsClosed(true);
    const handleReopen = () => {
        setIsClosed(false);
        setIsMinimized(false);
    };

    if (isClosed) {
        return (
            <div className={`fixed bottom-6 right-6 z-50 ${className}`}>
                <Tooltip title="Mở chat hỗ trợ" placement="left">
                    <Button
                        type="primary"
                        shape="circle"
                        size="large"
                        icon={<MessageOutlined />}
                        onClick={handleReopen}
                        className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 border-0 shadow-2xl animate-pulse"
                    />
                </Tooltip>
            </div>
        );
    }

    if (isMinimized) {
        return (
            <div className={`fixed bottom-6 right-6 z-50 ${className}`}>
                <Badge dot={messages.length > 0} color="green">
                    <Button
                        type="primary"
                        shape="circle"
                        size="large"
                        icon={<MessageOutlined />}
                        onClick={handleMaximize}
                        className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 border-0 shadow-2xl"
                    />
                </Badge>
            </div>
        );
    }

    return (
        <div className={`fixed bottom-10 right-20 z-[1009] ${className}`}>
            <Card
                className="w-90 max-h-[90vh] h-[500px]  shadow-2xl border-0 rounded-2xl overflow-hidden"
                styles={{ body: { padding: 0, height: "100%" } }}
            >
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <Badge dot={!!seller?.flagActive} color="green">
                                <Avatar
                                    src={seller?.avtImage}
                                    icon={<UserOutlined />}
                                    size="default"
                                    className="border-2 border-white"
                                />
                            </Badge>
                            <div>
                                <Text className="text-white font-semibold">
                                    {seller?.fullName || "Người bán"}
                                </Text>
                                <div className="text-xs text-blue-100">
                                    {seller?.flagActive
                                        ? "🟢 Đang hoạt động"
                                        : "⚫ Không hoạt động"}
                                </div>
                            </div>
                        </div>
                        <Space size="small">
                            {seller?.phone && (
                                <Tooltip title="Gọi điện">
                                    <Button
                                        type="text"
                                        size="small"
                                        icon={<PhoneOutlined />}
                                        className="text-white hover:bg-blue-400 rounded-full"
                                        onClick={() => window.open(`tel:${seller.phone}`)}
                                    />
                                </Tooltip>
                            )}
                            <Tooltip title="Thu nhỏ">
                                <Button
                                    type="text"
                                    size="small"
                                    icon={<MinusOutlined />}
                                    className="text-white hover:bg-blue-400 rounded-full"
                                    onClick={handleMinimize}
                                />
                            </Tooltip>
                            <Tooltip title="Đóng chat">
                                <Button
                                    type="text"
                                    size="small"
                                    icon={<CloseOutlined />}
                                    className="text-white hover:bg-red-500 rounded-full"
                                    onClick={handleClose}
                                />
                            </Tooltip>
                        </Space>
                    </div>
                </div>

                {/* Messages */}
                <div className="h-[350px] overflow-y-auto p-4 bg-gray-50">
                    <div className="space-y-3">
                        {messages.map((msg, idx) => {
                            // Xác định đây là tin nhắn của user hay seller
                            const isUser = msg.receiverId !== user.userName;
                            // Lấy avatar phù hợp
                            const avatarSrc = isUser ? user?.avtImage : seller?.avtImage;
                            // Lấy tên hiển thị phù hợp
                            const displayName = isUser
                                ? user?.fullName || "Bạn"
                                : seller?.fullName || "Người bán";
                            return (
                                <div
                                    key={idx}
                                    className={`flex ${isUser ? "justify-end" : "justify-start"} items-end`}
                                >
                                    {/* Avatar bên trái nếu là seller */}
                                    {!isUser && (
                                        <Avatar
                                            src={avatarSrc}
                                            icon={<UserOutlined />}
                                            size="small"
                                            className="mr-2 border"
                                        />
                                    )}
                                    <div>
                                        <div
                                            className={`max-w-xs px-4 py-2 rounded-2xl mb-1 ${isUser
                                                ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white"
                                                : "bg-white text-gray-800 border shadow-sm"
                                                }`}
                                        >
                                            {/* Tên người gửi */}
                                            <div className="text-xs font-semibold mb-1">
                                                {displayName}
                                            </div>
                                            {/* Nội dung tin nhắn */}
                                            <div className="text-sm">{msg.content}</div>
                                            <div className="text-sm text-gray-400 mt-1">
                                                {msg.sentAt &&
                                                    new Date(msg.sentAt).toLocaleTimeString("vi-VN", {
                                                        hour: "2-digit",
                                                        minute: "2-digit",
                                                    })}
                                            </div>

                                        </div>
                                    </div>
                                    {/* Avatar bên phải nếu là user */}
                                    {isUser && (
                                        <Avatar
                                            src={avatarSrc}
                                            icon={<UserOutlined />}
                                            size="small"
                                            className="ml-2 border"
                                        />
                                    )}
                                </div>
                            );
                        })}
                    </div>
                    <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <div className="border-t p-3 bg-white">
                    <div className="flex gap-2">
                        <TextArea
                            placeholder="Nhập tin nhắn..."
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            onKeyPress={handleKeyPress}
                            autoSize={{ minRows: 1, maxRows: 3 }}
                            className="flex-1 rounded-xl border-gray-200"
                        />
                        <div className="flex flex-col justify-end">
                            <Space direction="vertical" size="small">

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
                                    <div className="absolute bottom-16 right-2 z-50">
                                        <EmojiPicker
                                            emojiStyle={EmojiStyle.APPLE} // ✅ Sửa: dùng enum thay vì string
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
                                />
                            </Space>
                        </div>
                    </div>
                </div>
            </Card>
        </div>
    );
};

export default ChatBoxUser;

