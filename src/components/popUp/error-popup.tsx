
import { useState, useEffect } from "react"
import { AlertCircle, X } from "lucide-react"

interface ErrorPopupProps {
    message: string
    subMessage?: string
    duration?: number
    onClose?: () => void
}

export default function ErrorPopup({ message, subMessage, duration = 3000, onClose }: ErrorPopupProps) {
    const [isVisible, setIsVisible] = useState(true)

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(false)
            if (onClose) {
                setTimeout(onClose, 300) // Wait for animation to complete
            }
        }, duration)

        return () => clearTimeout(timer)
    }, [duration, onClose])

    const handleClose = () => {
        setIsVisible(false)
        if (onClose) {
            setTimeout(onClose, 300) // Wait for animation to complete
        }
    }

    return (
        <div
            className={`fixed bottom-4 right-4 bg-white rounded-lg shadow-lg p-4 max-w-sm w-full border-l-4 border-red-500 z-50 ${isVisible ? "animate-slide-in" : "animate-slide-out"
                }`}
        >
            <div className="flex items-start">
                <div className="flex-shrink-0">
                    <AlertCircle className="h-5 w-5 text-red-500" />
                </div>
                <div className="ml-3">
                    <p className="text-sm font-medium text-gray-900">{message}</p>
                    {subMessage && <p className="mt-1 text-sm text-gray-500">{subMessage}</p>}
                </div>
                <button onClick={handleClose} className="ml-auto flex-shrink-0 text-gray-400 hover:text-gray-500">
                    <span className="sr-only">Đóng</span>
                    <X className="h-5 w-5" />
                </button>
            </div>
        </div>
    )
}
