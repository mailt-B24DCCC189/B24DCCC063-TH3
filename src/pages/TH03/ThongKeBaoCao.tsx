import React from 'react';
import { Card, Row, Col } from 'antd';
import ColumnChart from '@/components/Chart/ColumnChart'; // Sử dụng component sẵn có của bạn

const ThongKeBaoCao = () => {
  const dataThongKe = [
    { type: 'Cắt tóc', sales: 1500000 },
    { type: 'Spa', sales: 3200000 },
    { type: 'Sửa chữa', sales: 800000 },
  ];

  return (
    <Row gutter={16}>
      <Col span={12}>
        <Card title="Doanh thu theo dịch vụ">
        <ColumnChart xField="type" yField="sales" data={dataThongKe} />
        </Card>
      </Col>
      <Col span={12}>
        <Card title="Số lượng lịch hẹn theo tháng">
           {/* Thêm biểu đồ khác tại đây */}
           <p>Tháng 3: 45 lịch hẹn</p>
        </Card>
      </Col>
    </Row>
  );
};
export default ThongKeBaoCao;