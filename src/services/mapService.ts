// services/MapService.ts
import axios from "axios";
import { AppConfig } from "../components/common/AppConfig";


const API_KEY = AppConfig.SecretKey.LOCATION;
const BASE_URL = "https://us1.locationiq.com/v1";

export const MapService = {
  /**
   * Lấy tọa độ từ địa chỉ
   */
  async geocode(address: string): Promise<[number, number]> {
    const url = `${BASE_URL}/search?key=${API_KEY}&q=${encodeURIComponent(
      address
    )}&format=json`;
    const res = await axios.get(url);
    const result = res.data[0];
    return [parseFloat(result.lon), parseFloat(result.lat)];
  },

  /**
   * Lấy tuyến đường chi tiết giữa hai điểm
   */
  async getDirections(from: [number, number], to: [number, number]) {
    const url = `${BASE_URL}/directions/driving/${from[0]},${from[1]};${to[0]},${to[1]}?key=${API_KEY}&steps=true&geometries=polyline&overview=full`;
    const res = await axios.get(url);
    const route = res.data.routes[0];

    return {
      polyline: route.geometry,
      duration: Math.round(route.duration / 60), // phút
      distance: (route.distance / 1000).toFixed(2), // km
      steps: route.legs[0].steps.map((step: any) => step.maneuver.instruction),
    };
  },

  /**
   * Tính khoảng cách đơn giản (không lấy route)
   */
  async getDistanceOnly(
    from: [number, number],
    to: [number, number]
  ): Promise<number> {
    const url = `${BASE_URL}/directions/driving/${from[0]},${from[1]};${to[0]},${to[1]}?key=${API_KEY}&overview=false`;
    const res = await axios.get(url);
    return res.data.routes[0].distance / 1000; // km
  },
};
