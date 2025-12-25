import { useState, useCallback } from "react";

export const useToast = () => {
  const [toasts, setToasts] = useState<Array<{ id: string; title: string; description: string; variant?: string }>>([]);

  const toast = useCallback(
    ({ title, description, variant = "default" }: { title: string; description: string; variant?: string }) => {
      const id = Date.now().toString();
      setToasts((prev) => [...prev, { id, title, description, variant }]);
      setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3000);
    },
    []
  );

  const ToastContainer = () => (
    <div className="fixed bottom-5 right-4 z-50 space-y-2">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`p-4 rounded-lg shadow-lg max-w-sm ${toast.variant === "destructive" ? "bg-red-500 text-white" : "bg-green-500 text-white"
            }`}
        >
          <div className="font-semibold">{toast.title}</div>
          <div className="text-sm">{toast.description}</div>
        </div>
      ))}
    </div>
  );

  return { toast, ToastContainer };
};