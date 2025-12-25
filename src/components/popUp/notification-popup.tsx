import { Check, X, AlertCircle } from "lucide-react";
import { useEffect, useState } from "react";


interface Props {
    message: string;
    subMessage?: string;
    duration?: number;
    onClose?: () => void;
    type?: 'success' | 'error'; // 'success' | 'error'
}

export default function NotificationPopup({
    message,
    subMessage,
    duration = 3000,
    onClose,
    type = 'success',
}: Props) {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(false);
            if (onClose) {
                setTimeout(onClose, 300);
            }
        }, duration);

        return () => clearTimeout(timer);
    }, [duration, onClose]);

    const handleClose = () => {
        setIsVisible(false);
        if (onClose) {
            setTimeout(onClose, 300);
        }
    };

    const color = type === 'success' ? 'green' : 'red';
    const Icon = type === 'success' ? Check : AlertCircle;

    return (
        <div
            className={`fixed bottom-4 right-4 bg-white rounded-lg shadow-lg p-4 max-w-sm w-full border-l-2 border-${color}-500 z-50 ${isVisible ? 'animate-slide-in' : 'animate-slide-out'
                }`}
        >
            <div className="flex items-start">
                <div className="flex-shrink-0">
                    <Icon className={`h-5 w-5 text-${color}-500`} />
                </div>
                <div className="ml-3">
                    <p className="text-sm font-medium text-gray-900">{message}</p>
                    {subMessage && <p className="mt-1 text-sm text-gray-500">{subMessage}</p>}
                </div>
                <button onClick={handleClose} className="ml-auto text-gray-400 hover:text-gray-500">
                    <X className="h-5 w-5" />
                </button>
            </div>
        </div>
    );
}
