
import React from "react";
import { Building, Users, Award } from 'lucide-react';

const AboutUs: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50">
      {/* Header */}
      {/* Mission Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-bold mb-6 text-gray-900">Sứ Mệnh Của Chúng Tôi</h2>
            <p className="text-lg text-gray-600">
              Chúng tôi cam kết mang đến trải nghiệm tìm kiếm và thuê phòng trọ đơn giản, an toàn và hiệu quả. RentEasy
              ra đời với mục tiêu giải quyết những khó khăn trong việc tìm kiếm chỗ ở phù hợp và kết nối người thuê với
              chủ nhà một cách nhanh chóng.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-teal-50 rounded-xl p-8 text-center">
              <div className="bg-teal-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Building className="h-8 w-8 text-teal-600" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">Đa dạng lựa chọn</h3>
              <p className="text-gray-600">
                Hàng ngàn phòng trọ, căn hộ với đầy đủ thông tin và hình ảnh thực tế giúp bạn dễ dàng so sánh và lựa
                chọn.
              </p>
            </div>

            <div className="bg-cyan-50 rounded-xl p-8 text-center">
              <div className="bg-cyan-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="h-8 w-8 text-cyan-600" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">Kết nối tin cậy</h3>
              <p className="text-gray-600">
                Chúng tôi xác thực thông tin chủ nhà và người thuê, đảm bảo mọi giao dịch đều minh bạch và an toàn.
              </p>
            </div>

            <div className="bg-teal-50 rounded-xl p-8 text-center">
              <div className="bg-teal-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="h-8 w-8 text-teal-600" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-gray-900">Dịch vụ chất lượng</h3>
              <p className="text-gray-600">
                Hỗ trợ 24/7, quy trình đặt phòng đơn giản và các công cụ quản lý hiệu quả cho cả người thuê và chủ nhà.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
              <img
                src="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80"
                alt="Câu chuyện của RentEasy"
                className="rounded-xl shadow-lg w-full h-auto object-cover"
              />
            </div>
            <div className="md:w-1/2">
              <h2 className="text-3xl font-bold mb-6 text-gray-900">Câu Chuyện Của Chúng Tôi</h2>
              <p className="text-lg text-gray-600 mb-6">
                RentEasy được thành lập vào đầu năm 2025 bởi một nhóm sinh viên từng gặp khó khăn trong việc tìm kiếm phòng
                trọ. Chúng tôi hiểu rõ những thách thức mà người thuê phòng phải đối mặt: thông tin không chính xác, giá
                cả không minh bạch, và quá trình đặt phòng phức tạp.
              </p>
              <p className="text-lg text-gray-600">
                Hiện tại, RentEasy đã trở thành nền tảng kết nối hàng nghìn chủ nhà và người thuê mỗi tháng,
                với hơn 50,000 giao dịch thành công. Chúng tôi tự hào mang đến giải pháp toàn diện cho thị trường cho
                thuê phòng trọ tại Việt Nam.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center text-gray-900">Đội Ngũ Của Chúng Tôi</h2>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                name: "Phạm	Phương Nam",
                position: "Khinh anh em (Cụt tay)",
                image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80"
                ,
              },
              {
                name: "Nguyễn Thị Hạnh",
                position: "Giám đốc Marketing",
                image:
                  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80",
              },
              {
                name: "Nguyễn	Đức	Dương",
                position: "Giám đốc Marketing",
                image:
                  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80",
              },
              {
                name: "Kiều Việt Phước",
                position: "Giám đốc Công nghệ",
                image:
                  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80",
              },
              {
                name: "Nguyễn Hữu Đạt",
                position: "Giám đốc Vận hành",
                image:
                  "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80",
              },
              {
                name: "Dư Tuấn Minh",
                position: "Giám đốc Vận hành",
                image:
                  "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80",
              },
            ].map((member, index) => (
              <div key={index} className="bg-gray-50 rounded-xl overflow-hidden shadow-md">
                <img
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  className="w-full h-64 object-cover object-center"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-1 text-gray-900">{member.name}</h3>
                  <p className="text-teal-600">{member.position}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};



export default AboutUs;



{/* 
  import React from "react";
import { Link } from "react-router-dom";
import { Building, Users, Award, MapPin, Phone, Mail, ArrowLeft, Home } from 'lucide-react';
  
  <section className="py-16 bg-gradient-to-r from-teal-500 to-cyan-600 text-white">
  <div className="container mx-auto px-4">
    <h2 className="text-3xl font-bold mb-12 text-center">Liên Hệ Với Chúng Tôi</h2>

    <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 text-center">
        <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
          <MapPin className="h-8 w-8" />
        </div>
        <h3 className="text-xl font-semibold mb-4">Địa Chỉ</h3>
        <p className="text-teal-50">
          123 Đường Nguyễn Huệ
          <br />
          Quận 1, TP. Hồ Chí Minh
          <br />
          Việt Nam
        </p>
      </div>

      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 text-center">
        <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
          <Phone className="h-8 w-8" />
        </div>
        <h3 className="text-xl font-semibold mb-4">Điện Thoại</h3>
        <p className="text-teal-50">
          Hỗ trợ: (028) 1234 5678
          <br />
          Kinh doanh: (028) 8765 4321
          <br />
          Hotline: 0901 234 567
        </p>
      </div>

      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 text-center">
        <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
          <Mail className="h-8 w-8" />
        </div>
        <h3 className="text-xl font-semibold mb-4">Email</h3>
        <p className="text-teal-50">
          info@renteasy.vn
          <br />
          suppođđrt@renteasy.vn
          <br />
          business@renteasy.vn
        </p>
      </div>
    </div>
  </div>
</section> 
"https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80"

*/}
