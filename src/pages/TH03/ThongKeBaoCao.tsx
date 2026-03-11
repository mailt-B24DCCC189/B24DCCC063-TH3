import React from 'react';
import { Card, Row, Col, Statistic } from 'antd';
import ColumnChart from '@/components/Chart/ColumnChart';

const ThongKeBaoCao = ({ lichHen }: any) => {
  const chartData = {
    xAxis: ['Chờ duyệt', 'Xác nhận', 'Hoàn thành', 'Hủy'],
    yAxis: [[
      lichHen.filter((l: any) => l.trangThai === 'Chờ duyệt').length,
      lichHen.filter((l: any) => l.trangThai === 'Xác nhận').length,
      lichHen.filter((l: any) => l.trangThai === 'Hoàn thành').length,
      lichHen.filter((l: any) => l.trangThai === 'Hủy').length,
    ]],
    yLabel: ['Số lịch hẹn'],
  };

  const doanhThu = lichHen.filter((l: any) => l.trangThai === 'Hoàn thành').length * 150000;

  return (
    <div>
      <Row gutter={16} style={{ marginBottom: 20 }}>
        <Col span={12}><Card><Statistic title="Tổng doanh thu dự tính" value={doanhThu} suffix="đ" /></Card></Col>
        <Col span={12}><Card><Statistic title="Tổng lịch hẹn hệ thống" value={lichHen.length} /></Card></Col>
      </Row>
      <Card title="Phân tích trạng thái lịch hẹn"><ColumnChart {...chartData} height={300} /></Card>
    </div>
  );
};
export default ThongKeBaoCao;