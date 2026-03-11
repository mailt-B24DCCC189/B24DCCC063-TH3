import React from 'react';
import ProTable from '@ant-design/pro-table';
import { Button, message, Popconfirm, Tag, Rate } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import { ModalForm, ProFormText, ProFormDigit } from '@ant-design/pro-form';
import { tinhDiemTrungBinh } from './utils';

const QuanLyNhanVien = ({ nhanVien, setNhanVien, lichHen }: any) => {
  const columns: any[] = [
    { title: 'Họ tên', dataIndex: 'hoTen' },
    { title: 'Lịch làm việc', dataIndex: 'lichLamViec', render: (t: string) => <Tag color="blue">{t}</Tag> },
    { title: 'Giới hạn khách/ngày', dataIndex: 'gioiHanKhach', align: 'center' },
    { 
      title: 'Đánh giá TB', 
      render: (_: any, record: any) => {
        const score = tinhDiemTrungBinh(record.id, lichHen);
        return <><Rate disabled defaultValue={score} allowHalf style={{ fontSize: 14 }} /> ({score})</>;
      } 
    },
    {
      title: 'Thao tác',
      render: (_: any, record: any) => (
        <Popconfirm title="Xóa nhân viên này?" onConfirm={() => {
          setNhanVien(nhanVien.filter((item: any) => item.id !== record.id));
          message.success('Đã xóa nhân viên');
        }}>
          <a style={{ color: 'red' }}>Xóa</a>
        </Popconfirm>
      ),
    },
  ];

  return (
    <ProTable
      headerTitle="Danh sách nhân viên"
      dataSource={nhanVien}
      rowKey="id"
      columns={columns}
      search={false}
      toolBarRender={() => [
        <ModalForm
          title="Thêm nhân viên mới"
          trigger={<Button type="primary" icon={<PlusOutlined />}>Thêm NV</Button>}
          onFinish={async (values: any) => {
            setNhanVien([...nhanVien, { ...values, id: Date.now().toString() }]);
            message.success('Đã thêm nhân viên thành công');
            return true;
          }}
        >
          <ProFormText name="hoTen" label="Họ tên nhân viên" rules={[{ required: true }]} />
          <ProFormText name="lichLamViec" label="Lịch làm việc (VD: 9h-17h T6)" rules={[{ required: true }]} />
          <ProFormDigit name="gioiHanKhach" label="Số khách tối đa/ngày" rules={[{ required: true }]} />
        </ModalForm>
      ]}
    />
  );
};
export default QuanLyNhanVien;