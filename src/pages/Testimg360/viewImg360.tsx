import { useEffect, useState } from "react";
import { ReactPhotoSphereViewer } from "react-photo-sphere-viewer";

export function MainPanorama({ img }: { img: { imageUrl: string; isMain: boolean } }) {
    const [canRender, setCanRender] = useState(false);
    const [fallback, setFallback] = useState(false);

    useEffect(() => {
        if (!img?.isMain) return;

        const preload = new Image();
        preload.src = img.imageUrl;

        preload.onload = () => {
            if (preload.width >= 2000 && preload.height >= 1000) {
                setCanRender(true);
                setFallback(false);
            } else {
                setCanRender(false);
                setFallback(true);
            }
        };
        preload.onerror = () => {
            setCanRender(false);
            setFallback(true);
        };
    }, [img]);

    if (canRender) {
        return (
            <div className="flex-1 min-h-0 h-full w-full">
                <ReactPhotoSphereViewer
                    src={img.imageUrl}
                    container="psv-container"
                    height="100%"
                    width="100%"
                />
            </div>
        );
    }

    if (fallback) {
        // Hiển thị ảnh thường nếu không đủ điều kiện panorama
        return (
            <div className="flex items-center justify-center h-full w-full bg-gray-100">
                <img
                    src={img.imageUrl}
                    alt="Ảnh không đủ điều kiện panorama"
                    className="max-w-full max-h-full object-contain"
                />
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white bg-opacity-80 px-4 py-2 rounded shadow">
                    Ảnh không đủ điều kiện panorama, đang hiển thị ảnh thường.
                </div>
            </div>
        );
    }

    return null;
}
