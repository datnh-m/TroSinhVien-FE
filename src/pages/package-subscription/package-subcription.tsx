import { Button, Typography } from 'antd';
const { Title, Text } = Typography;

const packages = [
    {
        name: 'Free',
        price: '0 đ/Tháng',
        features: [
            'Dung lượng lưu trữ: 512MB SSD',
            'Băng thông/tháng: 5GB',
            'CPU: 0.5 core',
            'RAM: 512MB',
            'FTP Account: 1',
            'MySQL/MariaDB: 1',
            'Domain: 0 (chỉ dùng subdomain)',
            'Subdomain: 1',
            'Alias/Parked Domain: Không hỗ trợ',
            'Email Account: 1',
            '❌ Không hỗ trợ ưu đãi',
        ],
        buttonText: 'Đăng ký miễn phí',
    },
     {
        name: 'Basic',
        price: '20.000/Tháng',
        features: [
            'Dung lượng lưu trữ: 1G SSD',
            'Băng thông/tháng: 10GB',
            'CPU: 0.5 core',
            'RAM: 512MB',
            'FTP Account: 1',
            'MySQL/MariaDB: 1',
            'Domain: 0 (chỉ dùng subdomain)',
            'Subdomain: 1',
            'Alias/Parked Domain: Unlimited',
            'Email Account: 1',
            '❌ Không hỗ trợ ưu đãi',
        ],
        buttonText: 'Thêm vào giỏ hàng',
    },
    {
        name: 'Optimized ',
        price: '50.000 đ/Tháng',
        features: [
            'Dung lượng lưu trữ: 2GB SSD',
            'Băng thông/tháng: 20GB',
            'CPU: 1 core',
            'RAM: 1GB',
            'FTP Account: Unlimited',
            'MySQL/MariaDB: 3',
            'Domain: 1',
            'Subdomain: Unlimited',
            'Alias/Parked Domain: 1',
            'Email Account: 3',
            '🎁 Tặng 1 tháng miễn phí khi thanh toán năm đầu',
        ],
        buttonText: 'Thêm vào giỏ hàng',
    },
];

export default function PackageSubcription() {
    return (
        <div className='bg-[#ffff] text-white py-3'>
            <div className="max-w-7xl mx-auto px-4">
                <h2 className="text-3xl font-bold mb-6 text-gray-900 text-center">Câu Chuyện Của Chúng Tôi</h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 justify-center py-10">
                    {packages.map((pkg, index) => (
                        <div
                            key={index}
                            className={`relative w-full max-w-sm mx-auto rounded-lg border 
                         ${pkg.name === 'BASIC' ? 'border-amber-500 bg-gradient-to-b from-amber-100 to-white'
                                    : 'border-teal-400 bg-gradient-to-b from-teal-100 to-white'}
                         shadow-md p-6 flex flex-col items-center 
                         transition-transform duration-300 hover:shadow-lg hover:-translate-y-1 hover:scale-[1.02]`}
                        >



                            <Title level={4} className="text-center">{pkg.name}</Title>
                            <Text className="text-xl font-semibold text-blue-600 mb-4">{pkg.price}</Text>

                            <ul className="text-sm text-gray-700 space-y-2 mb-6 max-w-md mx-auto">
                                {pkg.features.map((feature, i) => (
                                    <li key={i} className="flex items-start justify-start gap-2">
                                        <span className="text-green-500 mt-0.5">✔️</span>
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <Button type="primary" className="w-full !bg-amber-700 mt-auto ">
                                {pkg.buttonText}
                            </Button>
                        </div>
                    ))}
                </div>
            </div>
        </div>

    );
}
