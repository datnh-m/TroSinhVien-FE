import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import polyline from '@mapbox/polyline';
import { MapService } from '../../services/mapService';

import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

delete (L.Icon.Default.prototype as any)._getIconUrl;


L.Icon.Default.mergeOptions({
    iconRetinaUrl: '/leaflet/images/marker-icon-2x.png',
    iconUrl: '/leaflet/images/marker-icon.png',
    shadowUrl: '/leaflet/images/marker-shadow.png',
});

interface MapWithDirectionProps {
    destinationAddress?: string; // Địa chỉ người dùng nhập (tùy chọn)
    destinationCoords?: [number, number]; // [lng, lat] nếu không truyền address
}

const MapWithDirection: React.FC<MapWithDirectionProps> = ({
    destinationAddress,
    destinationCoords: propDestinationCoords,
}) => {
    const [userLocation, setUserLocation] = useState<[number, number] | null>(null); // [lng, lat]
    const [destinationCoords, setDestinationCoords] = useState<[number, number] | null>(null);
    const [routeCoords, setRouteCoords] = useState<[number, number][]>([]);
    const [info, setInfo] = useState<{ distance: string; duration: number; steps: string[] } | null>(null);

    // 1. Lấy vị trí user
    useEffect(() => {
        const watcherId = navigator.geolocation.watchPosition(
            (position) => {
                const coords: [number, number] = [
                    position.coords.longitude,
                    position.coords.latitude,
                ];
                setUserLocation(coords);
                console.log(`Cập nhật vị trí: ${coords}`);
            },
            (err) => {
                console.error("Lỗi định vị:", err);
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 300000
            }
        );

        return () => {
            navigator.geolocation.clearWatch(watcherId);
        };
    }, []);


    // 2. Xác định tọa độ đích: ưu tiên propDestinationCoords, nếu không có thì geocode address
    useEffect(() => {
        let cancelled = false;

        const updateDestination = async () => {
            if (propDestinationCoords) {
                setDestinationCoords(propDestinationCoords);
                console.log(`Sử dụng tọa độ đích từ prop: ${propDestinationCoords}`);
            } else if (destinationAddress) {
                try {
                    const coords = await MapService.geocode(destinationAddress);
                    if (!cancelled) setDestinationCoords(coords);
                } catch (err) {
                    console.error('Không thể geocode địa chỉ:', err);
                    if (!cancelled) setDestinationCoords(null);
                }
            } else {
                setDestinationCoords(null);
            }
        };

        updateDestination();

        return () => {
            cancelled = true;
        };
    }, [propDestinationCoords, destinationAddress]);


    // 3. Lấy directions khi cả 2 tọa độ đã sẵn sàng
    useEffect(() => {
        if (!userLocation || !destinationCoords) return;

        let cancelled = false;

        const fetchDirections = async () => {
            try {
                const result = await MapService.getDirections(userLocation, destinationCoords);
                // polyline.decode trả về [lat, lng], nhưng leaflet cần [lat, lng] (không đổi)
                const decoded = polyline.decode(result.polyline);
                const formatted: [number, number][] = decoded.map(
                    ([lat, lng]: [number, number]) => [lat, lng]
                );
                if (!cancelled) {
                    setRouteCoords(formatted);
                    setInfo({
                        distance: result.distance,
                        duration: result.duration,
                        steps: result.steps,
                    });
                }
            } catch (err) {
                if (!cancelled) {
                    console.error('Không thể lấy directions:', err);
                    setRouteCoords([]);
                    setInfo(null);
                }
            }
        };

        fetchDirections();

        return () => {
            cancelled = true;
        };
    }, [userLocation, destinationCoords]);

    if (!userLocation || !destinationCoords) return <p>Đang xử lý bản đồ...</p>;

    return (
        <>
            <MapContainer
                center={[userLocation[1], userLocation[0]]}
                zoom={14}
                style={{ height: '300px', width: '100%' }}
            >
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

                {/* Marker vị trí hiện tại */}
                <Marker position={[userLocation[1], userLocation[0]]}>
                    <Popup>Vị trí của bạn</Popup>
                </Marker>

                {/* Marker đích */}
                <Marker position={[destinationCoords[1], destinationCoords[0]]}>
                    <Popup>Điểm đến</Popup>
                </Marker>

                {/* Vẽ tuyến đường */}
                {routeCoords.length > 0 && (
                    <Polyline positions={routeCoords} pathOptions={{ color: 'blue' }} />
                )}
            </MapContainer>

            {/* Thông tin hành trình */}
            {info && (
                <div style={{ marginTop: '1rem' }}>
                    <h3>📌 Thông tin tuyến đường</h3>
                    <p>📏 Khoảng cách: {info.distance} km</p>
                    <p>⏱️ Thời gian dự kiến: {info.duration} phút</p>
                    <h4>🧭 Hướng dẫn đi:</h4>
                    <ul>
                        {info.steps.map((step, index) => (
                            <li key={index}>{step}</li>
                        ))}
                    </ul>
                </div>
            )}
        </>
    );
};

export default MapWithDirection;
