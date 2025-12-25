import React, { useState, useEffect } from 'react';
import { Button, Modal, message } from 'antd';
import { CheckCircleOutlined, StarOutlined, CrownOutlined } from '@ant-design/icons';
import { SubscriptionService } from '../../services/subscriptionService';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

interface Package {
  id: string;
  name: string;
  price: number;
  features: string[];
  icon: React.ReactNode;
  color: string;
}

interface CurrentSubscription {
  subscriptionId: string;
  packageId: string;
  packageName: string;
  amount: number;
  status: string;
  createdAt: string;
}

const packages: Package[] = [
  {
    id: 'P.01',
    name: 'Gói Cơ Bản',
    price: 0,
    features: [
      '2 bài đăng miễn phí',
      'Hiển thị tin cơ bản',
      'Không giới hạn thời gian'
    ],
    icon: <CheckCircleOutlined />,
    color: 'bg-gray-100'
  },
  {
    id: 'P.02',
    name: 'Gói Tiêu Chuẩn',
    price: 20000,
    features: [
      '5 tin đăng / 30 ngày',
      'Ưu tiên hiển thị trước tin miễn phí',
      'Huy hiệu "Tin đã xác minh"'
    ],
    icon: <StarOutlined />,
    color: 'bg-blue-50'
  },
  {
    id: 'P.03',
    name: 'Gói Tối Ưu',
    price: 50000,
    features: [
      '20 tin đăng / 30 ngày',
      '3 tin được ghim nổi bật đầu danh sách',
      'Hiển thị tin kèm "Huy hiệu VIP"'
    ],
    icon: <CrownOutlined />,
    color: 'bg-yellow-50'
  }
];

const PackageSubscription: React.FC = () => {
  const [loading, setLoading] = useState<string | null>(null);
  const [checkoutUrl, setCheckoutUrl] = useState<string>('');
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [currentSubscription, setCurrentSubscription] = useState<CurrentSubscription | null>(null);
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCurrentSubscription = async () => {
      if (isLoggedIn) {
        try {
          const response = await SubscriptionService.getCurrentSubscription();
          if (response.success) {
            setCurrentSubscription(response.data);
          }
        } catch (error) {
          console.error('Error fetching current subscription:', error);
        }
      }
    };

    fetchCurrentSubscription();
  }, [isLoggedIn]);

  const getPackageIndex = (packageId: string) => {
    return packages.findIndex(pkg => pkg.id === packageId);
  };

  const isPackageDisabled = (packageId: string) => {
    if (!currentSubscription) return false;
    const currentIndex = getPackageIndex(currentSubscription.packageId);
    const packageIndex = getPackageIndex(packageId);
    return packageIndex < currentIndex;
  };

  const handleSubscribe = async (packageId: string) => {
    if (!isLoggedIn) {
      message.info('Vui lòng đăng nhập để đăng ký gói dịch vụ');
      navigate('/login', { state: { from: '/package-subscription' } });
      return;
    }

    if (currentSubscription?.packageId === packageId) {
      message.info('Bạn đang sử dụng gói này');
      return;
    }

    try {
      setLoading(packageId);
      const response = await SubscriptionService.register({ packageId });
      console.log(response);
      if (response.success) {
        setCheckoutUrl(response.data.checkoutUrl);
        setIsModalVisible(true);
      } else {
        message.error(response.message || 'Đăng ký gói dịch vụ thất bại');
      }
    } catch (error) {
      message.error('Có lỗi xảy ra khi đăng ký gói dịch vụ');
    } finally {
      setLoading(null);
    }
  };

  const handleCheckout = () => {
    if (checkoutUrl) {
      window.location.href = checkoutUrl;
    }
  };

  return (
    <div className="py-16 bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Gói Đăng Tin Trọ</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Lựa chọn gói dịch vụ phù hợp để tăng hiệu quả đăng tin và tiếp cận nhiều người thuê hơn
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {packages.map((pkg) => {
            const isCurrentPackage = currentSubscription?.packageId === pkg.id;
            const isDisabled = isPackageDisabled(pkg.id);
            
            return (
              <div
                key={pkg.id}
                style={{ background: '#e6f0fa' }}
                className={`bg-blue-50 rounded-lg shadow-lg hover:shadow-2xl transition-transform hover:-translate-y-1 border border-blue-200 flex flex-col items-center p-8 ${
                  isDisabled ? 'opacity-50' : ''
                }`}
              >
                <div className="text-center mb-6">
                  <div className="text-4xl mb-4">{pkg.icon}</div>
                  <h3 className="text-xl font-bold mb-2">{pkg.name}</h3>
                  <p className="text-2xl font-bold text-gray-800">
                    {pkg.price === 0 ? 'Miễn phí' : `${pkg.price.toLocaleString('vi-VN')}đ`}
                  </p>
                  {isCurrentPackage && (
                    <div className="mt-2 text-green-600 font-semibold">
                      Đang sử dụng
                    </div>
                  )}
                </div>
                <ul className="mb-8 space-y-3 w-full">
                  {pkg.features.map((feature, index) => (
                    <li key={index} className="flex items-center">
                      <CheckCircleOutlined className="text-green-500 mr-2" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  type="primary"
                  block
                  loading={loading === pkg.id}
                  onClick={() => handleSubscribe(pkg.id)}
                  className="bg-[#257e7e] hover:bg-[#1a5c5c] font-bold"
                  style={{ height: 40 }}
                  disabled={isDisabled || isCurrentPackage}
                >
                  {isCurrentPackage ? 'Đang sử dụng' : 'Đăng ký ngay'}
                </Button>
              </div>
            );
          })}
        </div>
      </div>

      <Modal
        title="Thanh toán"
        open={isModalVisible}
        onOk={handleCheckout}
        onCancel={() => setIsModalVisible(false)}
        okText="Tiến hành thanh toán"
        cancelText="Hủy"
      >
        <p>Bạn sẽ được chuyển đến trang thanh toán để hoàn tất đăng ký gói dịch vụ.</p>
      </Modal>
    </div>
  );
};

export default PackageSubscription; 