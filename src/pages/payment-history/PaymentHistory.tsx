import React, { useState, useEffect } from 'react';
import { Table, Card, Tag, Typography, Spin } from 'antd';
import { formatService } from '../../services/formatService';
import { SubscriptionService, type PaymentHistoryItem } from '../../services/subscriptionService';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const { Title } = Typography;

const PaymentHistory: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [paymentHistory, setPaymentHistory] = useState<PaymentHistoryItem[]>([]);
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 0,
  });
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login', { state: { from: '/payment-history' } });
      return;
    }
    fetchPaymentHistory();
  }, [isLoggedIn, pagination.current, pagination.pageSize]);

  const fetchPaymentHistory = async () => {
    try {
      setLoading(true);
      const response = await SubscriptionService.getPaymentHistory(
        pagination.current,
        pagination.pageSize
      );
      if (response.success) {
        setPaymentHistory(response.data.items);
        setPagination(prev => ({
          ...prev,
          total: response.data.totalCount,
        }));
      }
    } catch (error) {
      console.error('Error fetching payment history:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'success':
      case 'completed':
        return 'success';
      case 'pending':
        return 'processing';
      case 'failed':
        return 'error';
      default:
        return 'default';
    }
  };

  const columns = [
    {
      title: 'Gói dịch vụ',
      dataIndex: 'packageName',
      key: 'packageName',
    },
    {
      title: 'Số tiền',
      dataIndex: 'amount',
      key: 'amount',
      render: (amount: number) => `${amount.toLocaleString('vi-VN')}đ`,
    },
    {
      title: 'Phương thức',
      dataIndex: 'paymentMethod',
      key: 'paymentMethod',
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={getStatusColor(status)}>
          {status.toLowerCase() === 'success' || status.toLowerCase() === 'completed' ? 'Thành công' : 
           status.toLowerCase() === 'pending' ? 'Đang xử lý' : 
           status.toLowerCase() === 'failed' ? 'Thất bại' : status}
        </Tag>
      ),
    },
    {
      title: 'Ngày thanh toán',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (date: string) => formatService.formatDate(date),
    },
    {
      title: 'Mô tả',
      dataIndex: 'description',
      key: 'description',
    },
  ];

  return (
    <div className="py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <Card>
          <Title level={2} className="mb-6">Lịch sử thanh toán</Title>
          <Spin spinning={loading}>
            <Table
              columns={columns}
              dataSource={paymentHistory}
              rowKey="paymentId"
              pagination={{
                ...pagination,
                onChange: (page, pageSize) => {
                  setPagination(prev => ({
                    ...prev,
                    current: page,
                    pageSize: pageSize || 10,
                  }));
                },
              }}
            />
          </Spin>
        </Card>
      </div>
    </div>
  );
};

export default PaymentHistory; 