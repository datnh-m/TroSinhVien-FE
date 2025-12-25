import { Card, Row, Col, Tag, Typography } from "antd"
import { CalendarOutlined, UserOutlined, ArrowRightOutlined } from "@ant-design/icons"
import { Link } from "react-router-dom"
const { Title, Paragraph, Text } = Typography

const blogPosts = [
    {
        id: 1,
        title: 'Tiền cọc - "chìa khóa" và "rào cản" đầu tiên khi thuê trọ',
        excerpt:
            "Khi đặt chân đến một phòng trọ mới, gần như chắc chắn bạn sẽ nghe đến khoản tiền cọc. Đây là một khoản tiền mà người thuê phải trả cho chủ trọ trước khi nhận phòng...",
        image: "/blog/blog_1.jpg?height=300&width=400",
        date: "15 Tháng 12, 2024",
        author: "Trọ Sinh Viên Uy Tín",
        category: "Tài chính",
        bgColor: "from-blue-500 to-blue-600",
        readTime: "5 phút đọc",
    },
    {
        id: 2,
        title: '"Giải mã" Hợp đồng Thuê trọ - Quyền lợi và Nghĩa vụ bạn cần nắm rõ',
        excerpt:
            "Hợp đồng thuê trọ không chỉ là một tờ giấy ghi lại thỏa thuận về giá cả và thời gian thuê. Nó còn là văn bản pháp lý quan trọng...",
        image: "/blog/blog_2.jpg?height=300&width=400",
        date: "10 Tháng 12, 2024",
        author: "Trọ Sinh Viên Uy Tín",
        category: "Pháp lý",
        bgColor: "from-orange-500 to-orange-600",
        readTime: "7 phút đọc",
    },
    {
        id: 3,
        title: "Checklist quan trọng trong ngày nhận phòng trọ mới",
        excerpt:
            "Ngày bạn chính thức chuyển đến phòng trọ mới đánh dấu một khởi đầu mới. Để đảm bảo mọi thứ suôn sẻ và tránh những rắc rối về sau...",
        image: "/blog/blog_3.jpg?height=300&width=400",
        date: "5 Tháng 12, 2024",
        author: "Trọ Sinh Viên Uy Tín",
        category: "Hướng dẫn",
        bgColor: "from-green-500 to-green-600",
        readTime: "6 phút đọc",
    },
]

export default function BlogPage() {
    return (
        <div className="min-h-2/4 bg-gray-50 py-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header Section */}
                <div className="text-center mb-12">
                    <Title level={1} className="text-4xl font-bold text-gray-900 mb-4">
                        Trọ Sinh Viên Uy Tín
                    </Title>
                    <Paragraph className="!text-2xl text-gray-600 max-w-4xl mx-auto">
                        Chia sẻ kinh nghiệm, kiến thức hữu ích về việc thuê trọ dành cho sinh viên
                    </Paragraph>
                </div>

                {/* Blog Grid */}
                <Row gutter={[24, 24]}>
                    {blogPosts.map((post) => (
                        <Col xs={24} md={12} lg={8} key={post.id}>
                            <Link to={`/blog/${post.id}`}>
                                <Card
                                    hoverable
                                    className="h-full overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                                    cover={
                                        <div className="relative h-64 overflow-hidden">
                                            <img
                                                src={post.image || "/placeholder.svg"}
                                                alt={post.title}
                                                className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                                            />


                                            <div className="absolute top-4 left-4">
                                                <Tag color="white" className="!text-gray-800 !font-medium">
                                                    {post.category}
                                                </Tag>
                                            </div>

                                        </div>
                                    }

                                >
                                    <div className="space-y-4">
                                        <Title level={3} className="text-black text-xl mb-2 line-clamp-2">
                                            {post.title}
                                        </Title>

                                        <Paragraph className="text-gray-600 line-clamp-3 mb-2">
                                            {post.excerpt}
                                        </Paragraph>

                                        <div className="flex items-center gap-4 text-sm text-gray-700 font-medium">
                                            <span className="flex items-center gap-1">
                                                <CalendarOutlined />
                                                {post.date}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <UserOutlined />
                                                {post.author}
                                            </span>
                                        </div>

                                        <div className="flex items-center justify-between mt-4">
                                            <Text className="text-sm text-gray-500">{post.readTime}</Text>
                                            <div className="flex items-center gap-2 text-blue-600 font-medium hover:text-blue-700 transition-colors">
                                                <span>Đọc thêm</span>
                                                <ArrowRightOutlined />
                                            </div>
                                        </div>
                                    </div>

                                </Card>
                            </Link>
                        </Col>
                    ))}
                </Row>
            </div>
        </div>
    )
}
