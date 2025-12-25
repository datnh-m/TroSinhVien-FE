
import React, { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import L from "leaflet";
import { Loader2, X, Upload, Camera, ImageIcon, ArrowLeft } from "lucide-react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Markdown } from "tiptap-markdown";
import { RoomAPI } from "./roomApi";
import { useToast } from "./Toast";
import { Field } from "./Field";
import { LocationSelectors } from "./LocationSelectors";
import type { RoomType, CreateRoomData } from "../create_room/types";
import { AppConfig } from "../../../components/common/AppConfig";

interface RoomFormProps {
  onSuccess?: () => void;
}

const initialFormData: CreateRoomData = {
  RoomTypeId: "",
  Title: "",
  Description: "",
  Price: 0,
  Area: 0,
  Address: "",
  WardId: "",
  Latitude: null,
  Longitude: null,
  AmenityNames: [],
  AmenityDescriptions: [],
  Images: [],
  Files: [],
};

const selectClassName =
  "w-full px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors text-sm";

// Toolbar component for TipTap
const TipTapToolbar = ({ editor }: { editor: any }) => {
  if (!editor) return null;
  return (
    <div className="flex items-center space-x-2 p-2 bg-gray-100 border-b border-gray-300 rounded-t-md">
      <button
        type="button"
        onClick={() => editor.chain().focus().toggleBold().run()}
        className={`px-2 py-1 rounded ${editor.isActive("bold") ? "bg-blue-500 text-white" : "bg-white text-gray-700"}`}
      >
        <strong>B</strong>
      </button>
      <button
        type="button"
        onClick={() => editor.chain().focus().toggleItalic().run()}
        className={`px-2 py-1 rounded ${editor.isActive("italic") ? "bg-blue-500 text-white" : "bg-white text-gray-700"}`}
      >
        <i>I</i>
      </button>
      <button
        type="button"
        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        className={`px-2 py-1 rounded ${editor.isActive("heading", { level: 2 }) ? "bg-blue-500 text-white" : "bg-white text-gray-700"}`}
      >
        H2
      </button>
      <button
        type="button"
        onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
        className={`px-2 py-1 rounded ${editor.isActive("heading", { level: 3 }) ? "bg-blue-500 text-white" : "bg-white text-gray-700"}`}
      >
        H3
      </button>
      <button
        type="button"
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        className={`px-2 py-1 rounded ${editor.isActive("bulletList") ? "bg-blue-500 text-white" : "bg-white text-gray-700"}`}
      >
        List
      </button>
    </div>
  );
};

export default function RoomForm({ onSuccess }: RoomFormProps) {
  const navigate = useNavigate();
  const [roomTypes, setRoomTypes] = useState<RoomType[]>([]);
  const [isFormLoading, setIsFormLoading] = useState(false);
  const [contactName, setContactName] = useState("");
  const [selectedLocation, setSelectedLocation] = useState({ province: "", district: "", ward: "" });
  const [maxOccupants, setMaxOccupants] = useState(0);
  const [electricityCost, setElectricityCost] = useState(0);
  const [waterCost, setWaterCost] = useState(0);
  const [serviceFee, setServiceFee] = useState(0);
  const [coordinates, setCoordinates] = useState<{ lat: number; lon: number } | null>(null);
  const [formData, setFormData] = useState<CreateRoomData>(initialFormData);
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [image360Files, setImage360Files] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [image360Previews, setImage360Previews] = useState<string[]>([]);
  const [furnishings, setFurnishings] = useState<{ name: string; description: string }[]>([]);
  const [newFurnishing, setNewFurnishing] = useState("");
  const [newFurnishingDescription, setNewFurnishingDescription] = useState("");

  const imageInputRef = useRef<HTMLInputElement>(null);
  const image360InputRef = useRef<HTMLInputElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);
  const { toast, ToastContainer } = useToast();

  const GEMINI_API_KEY = AppConfig.GemeniKey.LOCATION;
  const GEMINI_API_ENDPOINT = AppConfig.GeminiEnpoint.LOCATION;

  // Memoize formData.Address to ensure stable reference
  const address = useMemo(() => formData.Address, [formData.Address]);

  // TipTap editor for Description
  const descriptionEditor = useEditor({
    extensions: [
      StarterKit,
      Markdown.configure({
        html: true,
        tightLists: true,
        tightListClass: "tight",
        bulletListMarker: "-",
        linkify: false,
        breaks: true,
      }),
    ],
    content: formData.Description,
    editable: true,
    onUpdate: ({ editor }) => {
      const markdown = editor.storage.markdown.getMarkdown();
      setFormData((prev) => ({ ...prev, Description: markdown }));
    },
  });

  useEffect(() => {
    let isMounted = true;
    const urlParams = new URLSearchParams(window.location.search);
    const urlUserName = urlParams.get("user_name") || "";
    const token = localStorage.getItem("accessToken");
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split(".")[1]));
        if (isMounted) setContactName(urlUserName || payload.user_name || "");
      } catch (error) {
        console.error("Error decoding JWT:", error);
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");
        if (isMounted) {
          setContactName(urlUserName);
          toast({ title: "Lỗi", description: "Phiên đăng nhập không hợp lệ. Vui lòng đăng nhập lại.", variant: "destructive" });
          setTimeout(() => navigate("/login"), 2000);
        }
      }
    } else {
      if (isMounted) {
        setContactName(urlUserName);
        toast({ title: "Lỗi", description: "Vui lòng đăng nhập để tiếp tục.", variant: "destructive" });
        setTimeout(() => navigate("/login"), 2000);
      }
    }
    return () => {
      isMounted = false;
    };
  }, [toast, navigate]);

  useEffect(() => {
    let isMounted = true;
    RoomAPI.getRoomTypes()
      .then((types) => {
        if (isMounted) setRoomTypes(types);
      })
      .catch((error) => {
        if (isMounted) {
          console.error("Error loading room types:", error);
          setRoomTypes([]);
          toast({ title: "Lỗi", description: "Không thể tải danh sách loại phòng.", variant: "destructive" });
        }
      });
    return () => {
      isMounted = false;
    };
  }, [toast]);

  useEffect(() => {
    return () => {
      imagePreviews.forEach(URL.revokeObjectURL);
      image360Previews.forEach(URL.revokeObjectURL);
    };
  }, [imagePreviews, image360Previews]);

  useEffect(() => {
    if (mapRef.current && !mapInstanceRef.current) {
      mapInstanceRef.current = L.map(mapRef.current).setView([21.0285, 105.8542], 13);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(mapInstanceRef.current);
    }
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (!mapInstanceRef.current) return;

    if (coordinates) {
      const { lat, lon } = coordinates;
      if (markerRef.current) {
        const currentLatLng = markerRef.current.getLatLng();
        if (currentLatLng.lat !== lat || currentLatLng.lng !== lon || markerRef.current.getPopup()?.getContent() !== (address || "Vị trí hiện tại của bạn")) {
          mapInstanceRef.current.removeLayer(markerRef.current);
          markerRef.current = L.marker([lat, lon], { draggable: false })
            .addTo(mapInstanceRef.current)
            .bindPopup(address || "Vị trí hiện tại của bạn")
            .openPopup();
          mapInstanceRef.current.setView([lat, lon], 15);
        }
      } else {
        markerRef.current = L.marker([lat, lon], { draggable: false })
          .addTo(mapInstanceRef.current)
          .bindPopup(address || "Vị trí hiện tại của bạn")
          .openPopup();
        mapInstanceRef.current.setView([lat, lon], 15);
      }
    } else {
      mapInstanceRef.current.setView([21.0285, 105.8542], 13);
      if (markerRef.current) {
        mapInstanceRef.current.removeLayer(markerRef.current);
        markerRef.current = null;
      }
    }
  }, [coordinates, address]);

  const handleGetGPSLocation = useCallback(() => {
    navigator.geolocation.getCurrentPosition(
      ({ coords: { latitude: lat, longitude: lon } }) => {
        setCoordinates({ lat, lon });
        setFormData((prev) => ({ ...prev, Latitude: lat, Longitude: lon }));
        toast({ title: "Thành công", description: `Đã lấy tọa độ: Latitude ${lat}, Longitude ${lon}` });
      },
      (err) => {
        console.error("Không thể lấy vị trí người dùng:", err);
        toast({ title: "Lỗi", description: "Không thể lấy vị trí GPS. Vui lòng kiểm tra quyền truy cập vị trí.", variant: "destructive" });
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  }, [toast]);

  const isValidImageFile = (file: File) => {
    const validTypes = ["image/jpeg", "image/png", "image/gif"];
    if (!validTypes.includes(file.type)) {
      toast({ title: "Lỗi", description: `File ${file.name} không phải định dạng hình ảnh hợp lệ (JPEG, PNG, GIF).`, variant: "destructive" });
      return false;
    }
    return true;
  };

  const isValid360Image = (file: File): Promise<boolean> => new Promise((resolve) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      resolve(img.width === 2 * img.height && img.height >= 3000);
      URL.revokeObjectURL(url);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(false);
    };
    img.src = url;
  });

  const handleImageUpload = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      if (!files || files.length === 0) {
        toast({ title: "Cảnh báo", description: "Không có file nào được chọn.", variant: "destructive" });
        return;
      }
      const newFiles = Array.from(files).filter(isValidImageFile);
      if (newFiles.length > 0) {
        setImageFiles((prev) => [...prev, ...newFiles]);
        setImagePreviews((prev) => [...prev, ...newFiles.map((file) => URL.createObjectURL(file))]);
        toast({ title: "Thành công", description: `${newFiles.length} ảnh thường đã được chọn.` });
      } else {
        toast({ title: "Cảnh báo", description: "Không có ảnh hợp lệ nào được chọn.", variant: "destructive" });
      }
      e.target.value = "";
    },
    [toast]
  );

  const handle360ImageUpload = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      if (!files || files.length === 0) {
        toast({ title: "Cảnh báo", description: "Không có file nào được chọn.", variant: "destructive" });
        return;
      }
      const validFiles: File[] = [];
      const validPreviews: string[] = [];
      for (const file of Array.from(files)) {
        if (!isValidImageFile(file)) continue;
        if (await isValid360Image(file)) {
          validFiles.push(file);
          validPreviews.push(URL.createObjectURL(file));
        } else {
          toast({ title: "Cảnh báo", description: `${file.name} không phải ảnh 360 hợp lệ.`, variant: "destructive" });
        }
      }
      if (validFiles.length > 0) {
        setImage360Files((prev) => [...prev, ...validFiles]);
        setImage360Previews((prev) => [...prev, ...validPreviews]);
        toast({ title: "Thành công", description: `${validFiles.length} ảnh 360 độ đã được chọn.` });
      }
      e.target.value = "";
    },
    [toast]
  );

  const removeImage = useCallback((index: number) => {
    setImageFiles((prev) => prev.filter((_, i) => i !== index));
    setImagePreviews((prev) => {
      const newPreviews = prev.filter((_, i) => i !== index);
      if (index < prev.length) URL.revokeObjectURL(prev[index]);
      return newPreviews;
    });
  }, []);

  const remove360Image = useCallback((index: number) => {
    setImage360Files((prev) => prev.filter((_, i) => i !== index));
    setImage360Previews((prev) => {
      const newPreviews = prev.filter((_, i) => i !== index);
      if (index < prev.length) URL.revokeObjectURL(prev[index]);
      return newPreviews;
    });
  }, []);

  const validateForm = () => {
    if (!formData.Title.trim() || formData.Title.length < 3) throw new Error("Tiêu đề phòng phải có ít nhất 3 ký tự.");
    if (!formData.RoomTypeId || !roomTypes.some((type) => type.roomTypeId === formData.RoomTypeId)) throw new Error("Vui lòng chọn loại phòng hợp lệ.");
    if (formData.Price <= 0) throw new Error("Giá thuê phải lớn hơn 0.");
    if (formData.Area <= 0) throw new Error("Diện tích phải lớn hơn 0.");
    if (!formData.Address.trim() || formData.Address.length < 5) throw new Error("Địa chỉ phải có ít nhất 5 ký tự.");
    if (!formData.WardId.trim()) throw new Error("Vui lòng chọn phường/xã.");
    if (!formData.Description.trim() || formData.Description.length < 4) throw new Error("Mô tả phòng phải có ít nhất 4 ký tự.");
    if (furnishings.length === 0) throw new Error("Vui lòng cung cấp ít nhất một tiện ích.");
    if (furnishings.some((f) => !f.name.trim() || f.name.trim().length < 2)) throw new Error("Tên tiện ích phải có ít nhất 2 ký tự.");
    if ([...imageFiles, ...image360Files].length === 0) throw new Error("Vui lòng cung cấp ít nhất một hình ảnh.");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsFormLoading(true);
    try {
      validateForm();
      const createRoomData: CreateRoomData = {
        ...formData,
        AmenityNames: furnishings.map((f) => f.name),
        AmenityDescriptions: furnishings.map((f) => f.description),
        Images: [...imageFiles, ...image360Files].map((_, idx) => idx >= imageFiles.length),
        Files: [...imageFiles, ...image360Files],
      };
      console.log("Submitting CreateRoomData:", createRoomData);
      const result = await RoomAPI.createRoom(createRoomData);
      console.log("Room creation result:", result);
      toast({ title: "Thành công", description: "Phòng đã được tạo." });
      if (onSuccess) {
        console.log("Calling onSuccess...");
        onSuccess();
      } 
    } catch (error) {
      console.error("Submit error:", error);
      toast({ title: "Lỗi", description: error instanceof Error ? error.message : "Có lỗi xảy ra. Vui lòng thử lại.", variant: "destructive" });
    } finally {
      setIsFormLoading(false);
    }
  };

  const buildPrompt = (data: {
    title: string; price: number; area: number; roomType: string; maxOccupants: number; furnishings: string[];
    serviceCosts: string; address: string; additionalDescription: string;
  }) => `Hãy tạo một bài đăng cho thuê trọ với các thông tin sau:

Tiêu đề bài đăng: ${data.title}
Giá thuê: ${data.price.toLocaleString("vi-VN")} VNĐ/tháng
Diện tích: ${data.area} m²
Loại hình phòng: ${data.roomType}
Số người ở tối đa: ${data.maxOccupants}
Nội thất: ${data.furnishings.join(", ")}
Chi phí dịch vụ: ${data.serviceCosts}
Địa chỉ: ${data.address}
Mô tả thêm: ${data.additionalDescription}

Hãy tạo một bài đăng hấp dẫn, chuyên nghiệp và đầy đủ thông tin bằng tiếng Việt, sử dụng Markdown.`;

  const generateRoomContent = async () => {
    if (!GEMINI_API_ENDPOINT) throw new Error("Gemini API endpoint is not configured");
    const prompt = buildPrompt({
      title: formData.Title.trim(),
      price: formData.Price,
      area: formData.Area,
      roomType: roomTypes.find((type) => type.roomTypeId === formData.RoomTypeId)?.name || formData.RoomTypeId,
      maxOccupants,
      furnishings: furnishings.map((f) => f.name),
      serviceCosts: `Điện: ${electricityCost}k/kWh, Nước: ${waterCost}k/người, Phí dịch vụ: ${serviceFee}k/tháng`,
      address: `${formData.Address}, ${selectedLocation.ward}, ${selectedLocation.district}, ${selectedLocation.province}`.trim(),
      additionalDescription: formData.Description.trim(),
    });
    try {
      const response = await fetch(GEMINI_API_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": GEMINI_API_KEY },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
      });
      if (!response.ok) throw new Error(`Gemini API error: ${response.status} - ${await response.text()}`);
      const content = (await response.json())?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!content) throw new Error("Failed to generate content from Gemini API");
      return content;
    } catch (error) {
      console.error("Generate content error:", error);
      throw error;
    }
  };

  const handleGenerateContent = async () => {
    setIsFormLoading(true);
    try {
      if (!formData.Title.trim() || formData.Title.length < 3) throw new Error("Tiêu đề phòng phải tối thiểu 3 ký tự");
      if (!formData.RoomTypeId.trim()) throw new Error("Vui lòng chọn loại phòng");
      if (formData.Price <= 0) throw new Error("Giá thuê phải lớn hơn 0");
      if (formData.Area <= 0) throw new Error("Diện tích phòng phải lớn hơn 0");
      if (maxOccupants <= 0) throw new Error("Số lượng người tối đa phải lớn hơn 0");
      if (!formData.Address.trim() || formData.Address.length < 5) throw new Error("Địa chỉ phải tối thiểu 5 ký tự");
      if (!formData.WardId.trim()) throw new Error("Vui lòng chọn phường/xã");
      if (furnishings.length === 0) throw new Error("Vui lòng thêm ít nhất một tiện ích");
      if (electricityCost <= 0) throw new Error("Chi phí điện phải lớn hơn 0");
      if (waterCost <= 0) throw new Error("Chi phí nước phải lớn hơn 0");
      if (serviceFee <= 0) throw new Error("Phí dịch vụ phải lớn hơn 0");
      if (!contactName.trim()) throw new Error("Không thể lấy thông tin người liên hệ");
      const content = await generateRoomContent();
      setFormData((prev) => ({ ...prev, Description: content }));
      if (descriptionEditor) {
        descriptionEditor.commands.setContent(content);
      }
      toast({ title: "Thành công", description: "Nội dung đã được tạo và cập nhật vào mô tả phòng." });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Có lỗi xảy ra khi tạo nội dung";
      console.error("Generate content error:", message);
      toast({ title: "Lỗi", description: message, variant: "destructive" });
      if (message.includes("đăng nhập lại")) {
        setTimeout(() => navigate("/login"), 2000);
      }
    } finally {
      setIsFormLoading(false);
    }
  };

  const handleAddFurnishing = useCallback(() => {
    if (!newFurnishing.trim() || newFurnishing.length < 2) {
      toast({ title: "Lỗi", description: "Tên tiện ích phải có ít nhất 2 ký tự.", variant: "destructive" });
      return;
    }
    if (furnishings.some((f) => f.name === newFurnishing.trim())) {
      toast({ title: "Lỗi", description: "Tiện ích này đã tồn tại.", variant: "destructive" });
      return;
    }
    if (!newFurnishingDescription.trim() || newFurnishingDescription.length < 5) {
      toast({ title: "Lỗi", description: "Mô tả tiện ích phải có ít nhất 5 ký tự.", variant: "destructive" });
      return;
    }
    setFurnishings((prev) => [...prev, { name: newFurnishing.trim(), description: newFurnishingDescription.trim() }]);
    setNewFurnishing("");
    setNewFurnishingDescription("");
    toast({ title: "Thành công", description: "Tiện ích đã được thêm." });
  }, [newFurnishing, newFurnishingDescription, furnishings, toast]);

  const handleRemoveFurnishing = useCallback((index: number) => {
    setFurnishings((prev) => prev.filter((_, i) => i !== index));
    toast({ title: "Thành công", description: "Tiện ích đã được xóa." });
  }, [toast]);

  const handleFurnishingDescriptionChange = useCallback((index: number, value: string) => {
    setFurnishings((prev) => prev.map((f, i) => (i === index ? { ...f, description: value } : f)));
  }, []);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: name === "Price" || name === "Area" ? Number(value) || 0 : value }));
  }, []);

  const handleGenerateChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const numValue = Number(value) || 0;
    if (name === "maxOccupants") setMaxOccupants(numValue);
    if (name === "electricityCost") setElectricityCost(numValue);
    if (name === "waterCost") setWaterCost(numValue);
    if (name === "serviceFee") setServiceFee(numValue);
  }, []);

  const handleWardSelect = useCallback((wardId: string) => {
    setFormData((prev) => ({ ...prev, WardId: wardId }));
  }, []);

  const handleLocationChange = useCallback((location: { province: string; district: string; ward: string }) => {
    setSelectedLocation(location);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="w-full max-w-7xl mx-auto mb-4">
        <button type="button" onClick={() => navigate("/room-management")} className="inline-flex items-center text-sm font-medium text-gray-700 hover:text-blue-600 mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Quay lại danh sách phòng
        </button>
      </div>
      <div className="bg-white rounded-lg shadow-lg">
        <div className="p-6 border-b flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Tạo nội dung phòng trọ mới</h2>
            {contactName && <p className="text-sm text-gray-600 mt-1">Người đăng: <span className="font-medium">{contactName}</span></p>}
          </div>
          <button type="button" onClick={() => navigate("/room-management")} className="text-gray-400 hover:text-gray-600">
            <X className="h-6 w-6" />
          </button>
        </div>
        <div className="p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Tiêu đề phòng *</label>
                <Field name="Title" type="text" className={selectClassName} placeholder="Nhập tiêu đề phòng (tối thiểu 3 ký tự)" value={formData.Title} onChange={handleChange} required />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Loại phòng *</label>
                <select name="RoomTypeId" value={formData.RoomTypeId} onChange={handleChange} className={selectClassName} required>
                  <option value="">Chọn loại phòng</option>
                  {roomTypes.map((type) => (
                    <option key={type.roomTypeId} value={type.roomTypeId}>{type.name}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Giá thuê (VNĐ/tháng) *</label>
                <Field name="Price" type="number" className={selectClassName} placeholder="Nhập giá thuê" value={formData.Price} onChange={handleChange} />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Diện tích (m²) *</label>
                <Field name="Area" type="number" className={selectClassName} placeholder="Nhập diện tích" value={formData.Area} onChange={handleChange} />
              </div>
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Địa chỉ *</label>
              <Field name="Address" type="text" className={selectClassName} placeholder="Nhập địa chỉ chi tiết (tối thiểu 5 ký tự)" value={formData.Address} onChange={handleChange} required />
            </div>
            <div className="space-y-2">
              <div className="p-4 bg-blue-50 rounded-md">
                <h3 className="text-sm font-medium text-blue-800 mb-2">Thông tin địa chỉ</h3>
                <p className="text-xs text-blue-600 mb-2">Vui lòng chọn theo thứ tự: Tỉnh/Thành phố → Quận/Huyện → Phường/Xã</p>
                <LocationSelectors onWardSelect={handleWardSelect} onLocationChange={handleLocationChange} />
              </div>
              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Vị trí trên bản đồ</label>
                <button type="button" onClick={handleGetGPSLocation} className="mb-4 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500">
                  Lấy vị trí GPS
                </button>
                <div id="map" ref={mapRef} style={{ height: 300, border: "1px solid #ccc", borderRadius: "4px" }}></div>
              </div>
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Tiện ích *</label>
              <div className="flex flex-col space-y-2">
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={newFurnishing}
                    onChange={(e) => setNewFurnishing(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleAddFurnishing()}
                    placeholder="Tên tiện ích (tối thiểu 2 ký tự)"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  />
                  <input
                    type="text"
                    value={newFurnishingDescription}
                    onChange={(e) => setNewFurnishingDescription(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleAddFurnishing()}
                    placeholder="Mô tả tiện ích (tối thiểu 5 ký tự)"
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  />
                  <button type="button" onClick={handleAddFurnishing} className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300">ADD</button>
                </div>
                {furnishings.length > 0 && (
                  <div className="space-y-2">
                    {furnishings.map((furnishing, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <span className="px-2 py-1 bg-gray-200 text-gray-700 rounded-md">{furnishing.name}</span>
                        <Field
                          name="furnishingDescription"
                          type="text"
                          value={furnishing.description}
                          onChange={(e) => handleFurnishingDescriptionChange(index, e.target.value)}
                          placeholder="Mô tả tiện ích (tối thiểu 5 ký tự)"
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-md bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                          required
                        />
                        <button type="button" onClick={() => handleRemoveFurnishing(index)} className="text-gray-500 hover:text-gray-700"><X className="h-4 w-4" /></button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div className="space-y-3">
              <label className="text-sm font-medium text-gray-700 flex items-center"><ImageIcon className="h-4 w-4 mr-2" />Hình ảnh thường *</label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                <input ref={imageInputRef} type="file" multiple accept="image/jpeg,image/png,image/gif" onChange={handleImageUpload} className="hidden" />
                <button type="button" onClick={() => imageInputRef.current?.click()} className="w-full flex flex-col items-center justify-center py-4 text-gray-500 hover:text-gray-700">
                  <Upload className="h-8 w-8 mb-2" />
                  <span className="text-sm">Chọn ảnh thường từ thiết bị (JPEG, PNG, GIF)</span>
                </button>
              </div>
              {imagePreviews.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {imagePreviews.map((preview, index) => (
                    <div key={index} className="relative group">
                      <img src={preview || "/placeholder.png?height=100"} alt="Room" className="w-full h-24 object-cover rounded border" />
                      <button type="button" onClick={() => removeImage(index)} className="absolute top-1 right-1 h-6 w-6 bg-red-500 text-white rounded hover:bg-red-600 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"><X className="h-3 w-3" /></button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="space-y-3">
              <label className="text-sm font-medium text-gray-700 flex items-center"><Camera className="h-4 w-4 mr-2" />Hình ảnh 360 độ</label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                <input ref={image360InputRef} type="file" multiple accept="image/jpeg,image/png,image/gif" onChange={handle360ImageUpload} className="hidden" />
                <button type="button" onClick={() => image360InputRef.current?.click()} className="w-full flex flex-col items-center justify-center py-4 text-gray-500 hover:text-gray-700">
                  <Upload className="h-8 w-8 mb-2" />
                  <span className="text-sm">Chọn ảnh 360 độ từ thiết bị (JPEG, PNG, GIF)</span>
                </button>
              </div>
              {image360Previews.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {image360Previews.map((preview, index) => (
                    <div key={index} className="relative group">
                      <img src={preview || "/placeholder.png?height=100"} alt="360 degree" className="w-full h-24 object-cover rounded border" />
                      <span className="absolute top-1 left-1 bg-blue-500 text-white text-xs px-2 py-1 rounded">360°</span>
                      <button type="button" onClick={() => remove360Image(index)} className="absolute top-1 right-1 h-6 w-6 bg-red-500 text-white rounded hover:bg-red-600 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"><X className="h-3 w-3" /></button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Số lượng người tối đa *</label>
                <Field name="maxOccupants" type="number" className={selectClassName} placeholder="Nhập số lượng người tối đa" value={maxOccupants} onChange={handleGenerateChange} required />
              </div>
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Chi phí dịch vụ (VNĐ/tháng) *</label>
              <div className="p-4 bg-gray-50 rounded-lg">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-200">
                      <th className="border border-gray-300 px-4 py-2 text-left text-sm font-medium">Dịch vụ</th>
                      <th className="border border-gray-300 px-4 py-2 text-left text-sm font-medium">Tiền/tháng</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-300 px-4 py-2 text-sm">Điện</td>
                      <td className="border border-gray-300 px-4 py-2"><Field name="electricityCost" type="number" className="w-full px-3 py-1 rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 text-sm" placeholder="Nhập chi phí điện (kWh)" value={electricityCost} onChange={handleGenerateChange} required /></td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-2 text-sm">Nước</td>
                      <td className="border border-gray-300 px-4 py-2"><Field name="waterCost" type="number" className="w-full px-3 py-1 rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 text-sm" placeholder="Nhập chi phí nước" value={waterCost} onChange={handleGenerateChange} required /></td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-2 text-sm">Phí dịch vụ</td>
                      <td className="border border-gray-300 px-4 py-2"><Field name="serviceFee" type="number" className="w-full px-3 py-1 rounded-md border-gray-300 shadow-sm focus:border-teal-500 focus:ring-teal-500 text-sm" placeholder="Nhập phí dịch vụ" value={serviceFee} onChange={handleGenerateChange} required /></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Mô tả phòng * (tối thiểu 4 ký tự)</label>
              <div className="border border-gray-300 rounded-md">
                <TipTapToolbar editor={descriptionEditor} />
                <EditorContent editor={descriptionEditor} className="p-4 min-h-[150px] bg-white" />
              </div>
            </div>
            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                disabled={isFormLoading}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 flex items-center justify-center"
              >
                {isFormLoading && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                Tạo Phòng
              </button>
              <button
                type="button"
                onClick={handleGenerateContent}
                disabled={isFormLoading}
                className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-500 disabled:opacity-50"
              >
                Generate Content
              </button>
            </div>
          </form>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
}