
import { useEffect, useState } from "react"
import { Form, Input, DatePicker, Button, Avatar, Card, Upload, message, Row, Col, Tag, Cascader } from "antd"
import {
    UserOutlined,
    EditOutlined,
    SaveOutlined,
    CloseOutlined,
    MailOutlined,
    PhoneOutlined,
    CalendarOutlined,
    EnvironmentOutlined,
    CameraOutlined,
} from "@ant-design/icons"
import dayjs from "dayjs"
import { UserService } from "../../services/userService"

import type { UserProfile, UpdateUserPayload } from "../../types/UserInfo"
import { LocationService } from "../../services/locationService"
import type { CascaderOption, Location } from "../../types/location"

const mapToOption = (location: Location, isLeaf = false): CascaderOption => ({
    label: location.name,
    value: location.code,
    isLeaf,
});

export default function UserProfileView() {
    // Sample data
    const [messageApi, contextHolder] = message.useMessage();
    const [userProfile, setUserProfile] = useState<UserProfile>()
    const [isEditing, setIsEditing] = useState(false)
    const [formEdit] = Form.useForm()
    const [avatarUrl, setAvatarUrl] = useState<string | undefined>()
    const [locationInfo, setLocationInfo] = useState<Location | undefined>()
    const [avatarFile, setAvatarFile] = useState<File | undefined>()
    const [selectedWardId, setSelectedWardId] = useState<string | undefined>();


    const [cascaderOptions, setCascaderOptions] = useState<CascaderOption[]>([]);
    useEffect(() => {
        // Simulate fetching user profile data
        const fetchData = async () => {
            try {
                const data = await UserService.getCurrentUser()
                setUserProfile(data)
                setAvatarUrl(data.avtImage)

                // Lấy thông tin location (ward, district, province)
                if (data.wardId) {
                    try {
                        const location = await LocationService.getDistrictAndProvinceByWardCode(data.wardId)
                        setLocationInfo(location);
                    } catch (err) {
                        console.error("Error fetching location info:", err)
                    }
                }
            } catch (error) {
                console.error("Error fetching user profile:", error)
            }
        }
        fetchData()
    }, [])

    useEffect(() => {
        if (!isEditing) {
            // Khi người dùng thoát khỏi chế độ chỉnh sửa → refetch
            const fetchLatestUser = async () => {
                try {
                    const data = await UserService.getCurrentUser();
                    setUserProfile(data);
                    setAvatarUrl(data.avtImage);
                    // ✅ Load lại thông tin tỉnh → huyện → xã mới
                    if (data.wardId) {
                        const location = await LocationService.getDistrictAndProvinceByWardCode(data.wardId);
                        setLocationInfo(location); // cập nhật lại thông tin view
                    }
                } catch (error) {
                    console.error("Lỗi khi lấy user sau cập nhật:", error);
                }
            };

            fetchLatestUser();
        }
    }, [isEditing]);


    const handleEdit = () => {
        setIsEditing(true)
        formEdit.setFieldsValue({
            fullName: userProfile?.fullName,
            phone: userProfile?.phone,
            dob: dayjs(userProfile?.dob),
            wardId: locationInfo
                ? [locationInfo.name, locationInfo.districtName, locationInfo.provinceName]
                : undefined,
            mst: null,
        });

    }

    const handleCancel = () => {
        setIsEditing(false)
        setAvatarUrl(userProfile?.avtImage)
        formEdit.resetFields()
    }




    const handleSave = async (values: UpdateUserPayload) => {
        try {
            const finalWardId = selectedWardId ?? userProfile?.wardId ?? "";

            const updatePayload: UpdateUserPayload = {
                ...values,
                wardId: finalWardId,
                avatar: avatarFile,
            };

            const updatedUser = await UserService.updateUser(updatePayload);
            setUserProfile(updatedUser);
            setAvatarUrl(updatedUser.avtImage);
            setAvatarFile(undefined);
            setIsEditing(false);
            setSelectedWardId(undefined); // reset sau submit
            messageApi.success("Cập nhật thông tin thành công!");
        } catch (error) {
            messageApi.error("Có lỗi xảy ra khi cập nhật thông tin!");
            console.log(error);
        }
    };





    const handleAvatarChange = async (info: any) => {
        const file = info.file.originFileObj;
        if (file) {
            setAvatarFile(file);
            const reader = new FileReader();
            reader.onload = (e) => {
                setAvatarUrl(e.target?.result as string);
            };
            reader.readAsDataURL(file);
        }
    }

    useEffect(() => {
        const fetchInitialData = async () => {
            try {
                const provinces = await LocationService.getProvinces();

                setCascaderOptions(provinces.map((p) => mapToOption(p)));

            } catch (error) {
                console.error("Lỗi khi tải dữ liệu tỉnh/thành hoặc loại phòng:", error);
            }
        };

        fetchInitialData();
    }, []);


    const loadData = async (selectedOptions: CascaderOption[]) => {
        const target = selectedOptions[selectedOptions.length - 1];
        target.loading = true;

        if (selectedOptions.length === 1) {
            const districts = await LocationService.getDistrictsByProvinceCode(target.value);
            target.children = districts.map((d) => mapToOption(d));
        } else if (selectedOptions.length === 2) {
            const wards = await LocationService.getWardsByDistrictCode(target.value);
            target.children = wards.map((w) => mapToOption(w, true));
        }

        target.loading = false;
        setCascaderOptions([...cascaderOptions]);
    };


    const uploadProps = {
        name: "avatar",
        showUploadList: false,
        beforeUpload: (file: File) => {
            const isJpgOrPng = file.type === "image/jpeg" || file.type === "image/png";
            if (!isJpgOrPng) {
                messageApi.error("Chỉ có thể upload file JPG/PNG!");
                return false;
            }
            const isLt2M = file.size / 1024 / 1024 < 2;
            if (!isLt2M) {
                messageApi.error("Kích thước ảnh phải nhỏ hơn 2MB!");
                return false;
            }
            return true;
        },
        onChange: handleAvatarChange,
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8 px-4">
            <div className="max-w-5xl mx-auto">
                {contextHolder}
                {/* Header Card */}
                <Card className="mb-8 border-0 shadow-2xl bg-gradient-to-r from-blue-600 to-purple-600 text-white overflow-hidden relative">
                    <div className="absolute inset-0 bg-black/10"></div>
                    <div className="relative z-10 text-center py-8">
                        <div className="relative inline-block group">
                            <Avatar
                                size={140}
                                src={avatarUrl}
                                icon={<UserOutlined />}
                                className="border-4 border-white shadow-2xl transition-transform duration-300 group-hover:scale-105"
                            />
                            {isEditing && (
                                <Upload {...uploadProps} className="absolute -bottom-2 -right-2">
                                    <Button
                                        type="primary"
                                        shape="circle"
                                        icon={<CameraOutlined />}
                                        size="large"
                                        className="shadow-lg bg-white text-blue-600 border-0 hover:bg-gray-100 transition-all duration-300"
                                    />
                                </Upload>
                            )}
                        </div>
                        <h1 className="text-4xl font-bold mt-6 mb-4">{userProfile?.fullName}</h1>
                        <div className="flex justify-center gap-3 flex-wrap">
                            <Tag
                                color={userProfile?.flagActive ? "success" : "error"}
                                className="px-4 py-1 text-sm font-medium rounded-full"
                            >
                                {userProfile?.flagActive ? "🟢 Hoạt động" : "🔴 Không hoạt động"}
                            </Tag>
                            {userProfile?.flagAdmin && (
                                <Tag color="gold" className="px-4 py-1 text-sm font-medium rounded-full">
                                    👑 Admin
                                </Tag>
                            )}
                            {userProfile?.isEmailVerified && (
                                <Tag color="cyan" className="px-4 py-1 text-sm font-medium rounded-full">
                                    ✅ Email đã xác thực
                                </Tag>
                            )}
                        </div>
                    </div>
                </Card>

                {/* Main Content Card */}
                <Card className="border-0 shadow-xl bg-white/80 backdrop-blur-sm">
                    {!isEditing ? (
                        // View Mode
                        <div>
                            <div className="flex justify-between items-center mb-8">
                                <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
                                    <div className="w-1 h-8 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></div>
                                    Thông tin cá nhân
                                </h2>
                                <Button
                                    type="primary"
                                    icon={<EditOutlined />}
                                    onClick={handleEdit}
                                    size="large"
                                    className="bg-gradient-to-r from-blue-500 to-purple-500 border-0 shadow-lg hover:shadow-xl transition-all duration-300 rounded-xl px-6"
                                >
                                    Chỉnh sửa thông tin
                                </Button>
                            </div>

                            <Row gutter={[32, 24]}>
                                <Col xs={24} lg={12}>
                                    <div className="space-y-6">
                                        <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-6 rounded-2xl border border-blue-200 hover:shadow-lg transition-all duration-300">
                                            <div className="flex items-center space-x-4">
                                                <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
                                                    <MailOutlined className="text-white text-lg" />
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-sm text-blue-600 font-medium mb-1">Email</p>
                                                    <p className="font-semibold text-gray-800 text-lg">{userProfile?.email}</p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="bg-gradient-to-r from-green-50 to-green-100 p-6 rounded-2xl border border-green-200 hover:shadow-lg transition-all duration-300">
                                            <div className="flex items-center space-x-4">
                                                <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center">
                                                    <PhoneOutlined className="text-white text-lg" />
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-sm text-green-600 font-medium mb-1">Số điện thoại</p>
                                                    <p className="font-semibold text-gray-800 text-lg">{userProfile?.phone}</p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-6 rounded-2xl border border-purple-200 hover:shadow-lg transition-all duration-300">
                                            <div className="flex items-center space-x-4">
                                                <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center">
                                                    <CalendarOutlined className="text-white text-lg" />
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-sm text-purple-600 font-medium mb-1">Ngày sinh</p>
                                                    <p className="font-semibold text-gray-800 text-lg">
                                                        {dayjs(userProfile?.dob).format("DD/MM/YYYY")}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </Col>

                                <Col xs={24} lg={12}>
                                    <div className="space-y-6">
                                        <div className="bg-gradient-to-r from-red-50 to-red-100 p-6 rounded-2xl border border-red-200 hover:shadow-lg transition-all duration-300">
                                            <div className="flex items-center space-x-4">
                                                <div className="w-12 h-12 bg-red-500 rounded-xl flex items-center justify-center">
                                                    <EnvironmentOutlined className="text-white text-lg" />
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-sm text-red-600 font-medium mb-1">Mã phường/xã</p>
                                                    <p className="font-semibold text-gray-800 text-lg">{locationInfo?.name}, {locationInfo?.districtName}, {locationInfo?.provinceName}</p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* <div className="bg-gradient-to-r from-orange-50 to-orange-100 p-6 rounded-2xl border border-orange-200 hover:shadow-lg transition-all duration-300">
                                            <div className="flex items-center space-x-4">
                                                <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center">
                                                    <IdcardOutlined className="text-white text-lg" />
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-sm text-orange-600 font-medium mb-1">Mã số thuế</p>
                                                    <p className="font-semibold text-gray-800 text-lg">{userProfile?.mst}</p>
                                                </div>
                                            </div>
                                        </div> */}

                                        <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-6 rounded-2xl border border-gray-200 hover:shadow-lg transition-all duration-300">
                                            <div className="flex items-center space-x-4">
                                                <div className="w-12 h-12 bg-gray-500 rounded-xl flex items-center justify-center">
                                                    <CalendarOutlined className="text-white text-lg" />
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-sm text-gray-600 font-medium mb-1">Cập nhật lần cuối</p>
                                                    <p className="font-semibold text-gray-800 text-lg">
                                                        {dayjs(userProfile?.updatedAt).format("DD/MM/YYYY HH:mm")}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </Col>
                            </Row>
                        </div>
                    ) : (
                        // Edit Mode
                        <div>
                            <div className="flex justify-between items-center mb-8">
                                <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
                                    <div className="w-1 h-8 bg-gradient-to-b from-green-500 to-blue-500 rounded-full"></div>
                                    Chỉnh sửa thông tin
                                </h2>
                                <div className="space-x-3">
                                    <Button
                                        icon={<CloseOutlined />}
                                        onClick={handleCancel}
                                        size="large"
                                        className="rounded-xl px-6 hover:shadow-lg transition-all duration-300"
                                    >
                                        Hủy bỏ
                                    </Button>
                                    <Button
                                        type="primary"
                                        icon={<SaveOutlined />}
                                        onClick={() => formEdit.submit()}
                                        size="large"
                                        className="bg-gradient-to-r from-green-500 to-blue-500 border-0 shadow-lg hover:shadow-xl transition-all duration-300 rounded-xl px-6"
                                    >
                                        Lưu thay đổi
                                    </Button>
                                </div>
                            </div>

                            <div className="bg-gradient-to-br from-blue-50/50 to-purple-50/50 p-8 rounded-2xl border border-blue-100">
                                <Form
                                    form={formEdit}
                                    layout="vertical"
                                    onFinish={handleSave}
                                    onFinishFailed={(err) => {
                                        console.warn("❌ Form validation failed:", err);
                                        message.warning("Vui lòng kiểm tra lại các trường bị lỗi!");
                                    }}
                                    className="space-y-6"
                                >

                                    <Row gutter={[24, 24]}>
                                        <Col xs={24} md={12}>
                                            <Form.Item
                                                label={<span className="text-gray-700 font-semibold">Họ và tên</span>}
                                                name="fullName"
                                                rules={[
                                                    { required: true, message: "Vui lòng nhập họ và tên!" },
                                                    { min: 2, message: "Họ và tên phải có ít nhất 2 ký tự!" },
                                                ]}
                                            >
                                                <Input
                                                    placeholder="Nhập họ và tên"
                                                    size="large"
                                                    className="rounded-xl border-2 hover:border-blue-400 focus:border-blue-500 transition-all duration-300"
                                                />
                                            </Form.Item>
                                        </Col>

                                        <Col xs={24} md={12}>
                                            <Form.Item
                                                label={<span className="text-gray-700 font-semibold">Số điện thoại</span>}
                                                name="phone"
                                                rules={[
                                                    { required: true, message: "Vui lòng nhập số điện thoại!" },
                                                    { pattern: /^[0-9]{10,11}$/, message: "Số điện thoại không hợp lệ!" },
                                                ]}
                                            >
                                                <Input
                                                    placeholder="Nhập số điện thoại"
                                                    size="large"
                                                    className="rounded-xl border-2 hover:border-blue-400 focus:border-blue-500 transition-all duration-300"
                                                />
                                            </Form.Item>
                                        </Col>

                                        <Col xs={24} md={12}>
                                            <Form.Item
                                                label={<span className="text-gray-700 font-semibold">Ngày sinh</span>}
                                                name="dob"
                                                rules={[{ required: true, message: "Vui lòng chọn ngày sinh!" }]}
                                            >
                                                <DatePicker
                                                    className="w-full rounded-xl border-2 hover:border-blue-400 focus:border-blue-500 transition-all duration-300"
                                                    format="DD/MM/YYYY"
                                                    placeholder="Chọn ngày sinh"
                                                    size="large"
                                                />
                                            </Form.Item>
                                        </Col>

                                        <Col xs={24} md={12}>
                                            <Form.Item
                                                label={<span className="text-gray-700 font-semibold">Địa điểm</span>}
                                                name="wardId"
                                                rules={[{ required: true, message: "Vui lòng chọn phường/xã!" }]}

                                            >
                                                <Cascader
                                                    options={cascaderOptions}
                                                    loadData={loadData}
                                                    changeOnSelect
                                                    placeholder="Chọn địa điểm"
                                                    size="large"
                                                    allowClear
                                                    showSearch={{
                                                        filter: (inputValue, path) =>
                                                            path.some((option) =>
                                                                option.label?.toLowerCase().includes(inputValue.toLowerCase()),
                                                            ),
                                                    }}
                                                    className="!w-full"

                                                    onChange={(value) => {
                                                        // Cập nhật state wardId khi user chọn
                                                        const wardId = value[value.length - 1] as string;
                                                        setSelectedWardId(wardId);
                                                    }}

                                                />
                                            </Form.Item>
                                        </Col>

                                        {/* <Col xs={24} md={12}>
                                            <Form.Item
                                                label={<span className="text-gray-700 font-semibold">Mã số thuế</span>}
                                                name="mst"
                                                rules={[{ required: true, message: "Vui lòng nhập mã số thuế!" }]}
                                            >
                                                <Input
                                                    placeholder="Nhập mã số thuế"
                                                    size="large"
                                                    className="rounded-xl border-2 hover:border-blue-400 focus:border-blue-500 transition-all duration-300"
                                                />
                                            </Form.Item>
                                        </Col> */}
                                    </Row>
                                </Form>
                            </div>
                        </div>
                    )}
                </Card>
            </div>
        </div>
    )
}
