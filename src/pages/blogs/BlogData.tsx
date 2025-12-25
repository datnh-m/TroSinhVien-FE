
import { Typography, Tag, Button } from "antd"
import { CalendarOutlined, UserOutlined, ClockCircleOutlined, ArrowLeftOutlined } from "@ant-design/icons"
import { Link, useParams } from "react-router-dom"

const { Title } = Typography

const blogData = {
    1: {
        title: 'Tiền cọc - "chìa khóa" và "rào cản" đầu tiên khi thuê trọ',
        content: `Khi đặt chân đến một phòng trọ mới, gần như chắc chắn bạn sẽ nghe đến khoản tiền cọc. Đây là một khoản tiền mà người thuê phải trả cho chủ trọ trước khi nhận phòng, có vai trò như một sự đảm bảo cho việc thực hiện hợp đồng thuê và trách nhiệm của người thuê đối với tài sản của chủ trọ. Thông thường, số tiền cọc sẽ tương đương với 1 đến 3 tháng tiền thuê nhà, tùy thuộc vào thỏa thuận giữa hai bên.

Vậy, những điều bạn cần biết về tiền cọc là gì?

**Mục đích của tiền cọc:** Chủ trọ sử dụng khoản tiền này để phòng ngừa các rủi ro có thể xảy ra trong quá trình bạn thuê, ví dụ như bạn chuyển đi trước thời hạn hợp đồng mà không báo trước, hoặc gây hư hỏng tài sản trong phòng.

**Thỏa thuận rõ ràng về điều kiện hoàn trả:** Đây là yếu tố cực kỳ quan trọng. Bạn cần trao đổi kỹ với chủ trọ về những trường hợp nào bạn sẽ được hoàn trả toàn bộ tiền cọc, trường hợp nào bị trừ một phần, hoặc thậm chí không được hoàn trả. Ví dụ, nếu bạn ở hết thời hạn hợp đồng và không gây hư hỏng gì, bạn có quyền nhận lại toàn bộ tiền cọc. Ngược lại, nếu bạn tự ý chấm dứt hợp đồng trước thời hạn, bạn có thể mất cọc.

**Ghi rõ trong hợp đồng:** Mọi thỏa thuận liên quan đến tiền cọc (số tiền, điều kiện hoàn trả) cần được ghi chép một cách chi tiết và rõ ràng trong hợp đồng thuê trọ. Điều này sẽ giúp bảo vệ quyền lợi của cả người thuê và người cho thuê, tránh những tranh chấp không đáng có sau này.

**Kiểm tra kỹ lưỡng trước khi đặt cọc:** Trước khi quyết định đặt cọc, hãy chắc chắn rằng bạn thực sự ưng ý với căn phòng và các điều khoản thuê. Đừng ngần ngại hỏi kỹ mọi thắc mắc của bạn với chủ trọ.

Hiểu rõ về tiền cọc sẽ giúp bạn tránh được những rắc rối tài chính không mong muốn trong quá trình thuê trọ. Hãy luôn cẩn trọng và thỏa thuận rõ ràng ngay từ đầu nhé!

Trọ sinh viên uy tín - nơi giúp bạn tìm kiếm phòng trọ giá tốt, an toàn và đầy đủ tiện nghi. Sau khi nhận phòng, nếu bạn có bất kỳ thắc mắc nào liên quan đến quyền lợi và nghĩa vụ của người thuê, đừng ngần ngại liên hệ với chúng tôi để được hỗ trợ ngay!`,
        image: "/blog/blog_1.jpg?height=400&width=800",
        date: "15 Tháng 12, 2024",
        author: "Trọ Sinh Viên Uy Tín",
        category: "Tài chính",
        readTime: "5 phút đọc",
    },
    2: {
        title: '"Giải mã" Hợp đồng Thuê trọ - Quyền lợi và Nghĩa vụ bạn cần nắm rõ',
        content: `Hợp đồng thuê trọ không chỉ là một tờ giấy ghi lại thỏa thuận về giá cả và thời gian thuê. Nó còn là văn bản pháp lý quan trọng, quy định rõ ràng về quyền lợi và nghĩa vụ của cả người thuê và người cho thuê. Việc hiểu rõ các điều khoản trong hợp đồng sẽ giúp bạn tránh được những rủi ro và tranh chấp không đáng có trong suốt quá trình thuê nhà.

Vậy, những "bí mật" nào ẩn chứa trong một bản hợp đồng thuê trọ?

**Thông tin các bên và đối tượng hợp đồng:** Hợp đồng cần ghi rõ thông tin cá nhân của người thuê và người cho thuê (họ tên, địa chỉ, số CMND/CCCD), cũng như mô tả chi tiết về căn phòng cho thuê (địa chỉ, diện tích, các tiện nghi đi kèm). Hãy đảm bảo thông tin này chính xác.

**Thời hạn thuê và giá thuê:** Điều khoản này quy định thời gian bạn được phép sử dụng căn phòng và số tiền bạn phải trả hàng tháng. Cần lưu ý về ngày bắt đầu và ngày kết thúc hợp đồng, cũng như phương thức thanh toán tiền thuê.

**Tiền cọc và các chi phí khác:** Như chúng ta đã thảo luận, tiền cọc và các chi phí phát sinh (điện, nước, internet, phí dịch vụ...) cần được ghi rõ ràng về số tiền và cách tính.

**Quyền và nghĩa vụ của người thuê:** Bạn có quyền được sử dụng không gian thuê theo đúng mục đích, được yêu cầu sửa chữa nếu các hạng mục cơ bản bị hư hỏng. Nghĩa vụ của bạn là thanh toán tiền thuê đúng hạn, giữ gìn vệ sinh chung, và bồi thường nếu gây hư hỏng tài sản (nếu có).

**Quyền và nghĩa vụ của người cho thuê:** Chủ trọ có quyền nhận tiền thuê đúng hạn, kiểm tra tình trạng phòng (có báo trước), và yêu cầu người thuê thực hiện đúng hợp đồng. Nghĩa vụ của họ là đảm bảo các điều kiện sống cơ bản cho người thuê theo thỏa thuận.

**Các điều khoản đặc biệt và điều khoản chấm dứt hợp đồng:** Hợp đồng có thể có thêm các thỏa thuận riêng (ví dụ: về việc nuôi thú cưng, sửa chữa nhỏ...). Đồng thời, các điều kiện để chấm dứt hợp đồng trước thời hạn cũng cần được quy định rõ ràng.

Đừng ngần ngại đọc kỹ từng điều khoản và hỏi rõ những chỗ bạn chưa hiểu trước khi ký vào bản hợp đồng thuê trọ nhé. Một bản hợp đồng minh bạch sẽ là nền tảng cho một mối quan hệ thuê nhà suôn sẻ!

Trọ sinh viên uy tín - nơi giúp bạn tìm kiếm phòng trọ giá tốt, an toàn và đầy đủ tiện nghi. Sau khi nhận phòng, nếu bạn có bất kỳ thắc mắc nào liên quan đến quyền lợi và nghĩa vụ của người thuê, đừng ngần ngại liên hệ với chúng tôi để được hỗ trợ ngay!`,
        image: "/blog/blog_2.jpg?height=400&width=800",
        date: "10 Tháng 12, 2024",
        author: "Trọ Sinh Viên Uy Tín",
        category: "Pháp lý",
        readTime: "7 phút đọc",
    },
    3: {
        title: "Checklist quan trọng trong ngày nhận phòng trọ mới",
        content: `Ngày bạn chính thức chuyển đến phòng trọ mới đánh dấu một khởi đầu mới. Để đảm bảo mọi thứ suôn sẻ và tránh những rắc rối về sau, hãy "bỏ túi" ngay checklist những việc cần làm khi nhận phòng dưới đây nhé!

**Kiểm tra "tổng thể" căn phòng:**

**Cơ sở vật chất:** Dành thời gian đi một vòng quanh phòng, kiểm tra kỹ lưỡng các hạng mục như tường, sàn, trần nhà có bị ẩm mốc, nứt vỡ gì không.

**Điện và nước:** Bật tắt thử các công tắc điện, vòi nước xem có hoạt động bình thường không. Kiểm tra hệ thống chiếu sáng, ổ cắm điện.

**Nhà vệ sinh:** Xả nước bồn cầu, kiểm tra vòi sen, lavabo xem có bị tắc nghẽn hay rò rỉ không.

**Cửa và khóa:** Đóng mở cửa, kiểm tra độ chắc chắn của khóa cửa, đảm bảo an toàn.

**Nội thất (nếu có):** Rà soát tình trạng các đồ dùng được trang bị sẵn như giường, tủ, bàn ghế... Nếu có bất kỳ hư hỏng nào, hãy báo ngay cho chủ trọ.

**Ghi chép và đối chiếu:**

**Chỉ số điện, nước:** Cùng chủ trọ ghi lại chỉ số điện và nước tại thời điểm nhận phòng. Chụp ảnh lại để làm bằng chứng, tránh những tranh cãi về sau khi thanh toán.

**Đối chiếu với hợp đồng:** Kiểm tra xem tình trạng thực tế của căn phòng và các tiện nghi có đúng như mô tả trong hợp đồng không.

**Trao đổi thông tin quan trọng:**

**Quy định của khu trọ:** Hỏi rõ về giờ giấc sinh hoạt, vấn đề an ninh, đổ rác, chỗ để xe...

**Thông tin liên hệ của chủ trọ:** Lưu lại số điện thoại và các phương thức liên lạc khác của chủ trọ khi cần thiết.

**"Nghi lễ" làm quen (nếu có thể):**

**Chào hỏi hàng xóm:** Một lời chào thân thiện sẽ giúp bạn dễ dàng hòa nhập với môi trường sống mới.

Hoàn thành những việc này ngay khi nhận phòng sẽ giúp bạn có một khởi đầu thuận lợi và an tâm hơn trong suốt thời gian thuê trọ. Chúc bạn có những ngày tháng thoải mái tại "ngôi nhà" mới của mình!

Trọ sinh viên uy tín - nơi giúp bạn tìm kiếm phòng trọ giá tốt, an toàn và đầy đủ tiện nghi. Sau khi nhận phòng, nếu bạn có bất kỳ thắc mắc nào liên quan đến quyền lợi và nghĩa vụ của người thuê, đừng ngần ngại liên hệ với chúng tôi để được hỗ trợ ngay!`,
        image: "/blog/blog_3.jpg?height=400&width=800",
        date: "5 Tháng 12, 2024",
        author: "Trọ Sinh Viên Uy Tín",
        category: "Hướng dẫn",
        readTime: "6 phút đọc",
    },
}

export default function BlogDetailPage() {
    const params = useParams()
    const id = params.id as string
    const post = blogData[(id as unknown) as 1 | 2 | 3];


    if (!post) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <Title level={2}>Bài viết không tồn tại</Title>
                    <Link to="/blog">
                        <Button type="primary" icon={<ArrowLeftOutlined />}>
                            Quay lại blog
                        </Button>
                    </Link>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Image */}
            <div className="relative h-50  md:h-60 overflow-hidden">

                <div className="absolute inset-0 flex items-center justify-center">

                    <div className="text-start max-w-4xl px-4">

                        <Title level={1} className="!text-black mb-4 text-2xl md:text-3xl">
                            {post.title}
                        </Title>

                        <div className="flex items-center gap-6  text-sm opacity-90">
                            <Tag color="white" className="!text-gray-800 !font-medium mb-4">
                                {post.category}
                            </Tag>
                            <span className="flex items-center gap-2">
                                <CalendarOutlined />
                                {post.date}
                            </span>
                            <span className="flex items-center gap-2">
                                <UserOutlined />
                                {post.author}
                            </span>
                            <span className="flex items-center gap-2">
                                <ClockCircleOutlined />
                                {post.readTime}
                            </span>
                        </div>
                    </div>
                </div>
            </div>


            {/* Content */}
            <section className="py-16 bg-gray-50">

                <div className="container mx-auto px-4">



                    <div className="flex  md:flex-col flex-row items-center gap-12">


                        <div className="w-4xl space-y-6">

                            {/* Nút quay lại nằm trên cùng, thẳng hàng content */}
                            <div>
                                <Link to="/blog">
                                    <Button
                                        icon={<ArrowLeftOutlined />}
                                        className=" !bg-pink-50"
                                    >
                                        Quay lại blog
                                    </Button>
                                </Link>
                            </div>

                            {/* Content */}
                            <img
                                src={post.image || "/placeholder.svg"}
                                alt={post.title}
                                className="rounded-xl shadow-lg w-full h-auto object-cover"
                            />

                            {post.content.split("\n\n").map((paragraph, index) => {
                                const headingMatch = paragraph.match(/^\*\*(.+?)\*\*[:：]\s*(.*)/);

                                if (headingMatch) {
                                    const headingText = headingMatch[1].trim();
                                    const remainingText = headingMatch[2].trim();

                                    return (
                                        <div key={index} className="mb-2">
                                            <h2 className="text-2xl font-bold text-gray-900 mb-2">{headingText}</h2>
                                            {remainingText && (
                                                <p className="text-base text-gray-700 leading-relaxed">{remainingText}</p>
                                            )}
                                        </div>
                                    );
                                }

                                // Xử lý in đậm nếu có **bold** trong đoạn
                                const parts = paragraph.split(/\*\*(.*?)\*\*/g);
                                return (
                                    <p key={index} className="text-base text-gray-700 leading-relaxed mb-6">
                                        {parts.map((part, i) =>
                                            i % 2 === 1 ? (
                                                <strong key={i} className="font-semibold text-gray-900">
                                                    {part}
                                                </strong>
                                            ) : (
                                                part
                                            )
                                        )}
                                    </p>
                                );
                            })}

                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
