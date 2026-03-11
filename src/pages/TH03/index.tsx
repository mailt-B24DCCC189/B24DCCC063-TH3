import React, { useState, useEffect } from 'react';
import { PageContainer } from '@ant-design/pro-layout';
import { Tabs } from 'antd';
import QuanLyNhanVien from './QuanLyNhanVien';
import QuanLyLichHen from './QuanLyLichHen';
import DanhGiaDichVu from './DanhGiaDichVu';
import ThongKeBaoCao from './ThongKeBaoCao';

const Bai3Main = () => {
  const [nhanVien] = useState(() => JSON.parse(localStorage.getItem('th3_nv') || '[]'));
  const [lichHen, setLichHen] = useState(() => JSON.parse(localStorage.getItem('th3_lh') || '[]'));

  useEffect(() => {
    localStorage.setItem('th3_lh', JSON.stringify(lichHen));
  }, [lichHen]);

  return (
    <PageContainer title="Hệ thống Đặt lịch hẹn">
      <Tabs type="card">
        <Tabs.TabPane tab="Nhân viên & Dịch vụ" key="1"><QuanLyNhanVien nhanVien={nhanVien} /></Tabs.TabPane>
        <Tabs.TabPane tab="Quản lý lịch hẹn" key="2"><QuanLyLichHen lichHen={lichHen} setLichHen={setLichHen} /></Tabs.TabPane>
        <Tabs.TabPane tab="Đánh giá khách hàng" key="3"><DanhGiaDichVu lichHen={lichHen} setLichHen={setLichHen} /></Tabs.TabPane>
        <Tabs.TabPane tab="Báo cáo thống kê" key="4"><ThongKeBaoCao lichHen={lichHen} /></Tabs.TabPane>
      </Tabs>
    </PageContainer>
  );
};
export default Bai3Main;