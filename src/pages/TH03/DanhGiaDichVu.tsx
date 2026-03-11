import React from 'react';
import ProTable from '@ant-design/pro-table';
import { Rate, Input, message, Button } from 'antd';
import { ModalForm, ProFormRate, ProFormTextArea } from '@ant-design/pro-form';

const DanhGiaDichVu = ({ lichHen, setLichHen }: any) => {
  const dsHoanThanh = lichHen.filter((l: any) => l.trangThai === 'Hoàn thành');

  const columns: any[] = [
    { title: 'Khách hàng', dataIndex: 'khachHang', width: 150 },
    { 
      title: 'Đánh giá & Bình luận', 
      render: (_: any, record: any) => (
        record.danhGia ? (
          <div style={{ padding: '8px', background: '#f9f9f9', borderRadius: '4px' }}>
            <Rate disabled defaultValue={record.danhGia.soSao} style={{ fontSize: 14 }} />
            <p><i>"{record.danhGia.binhLuan}"</i></p>
            {record.danhGia.phanHoi && <div style={{ color: '#1890ff' }}><b>NV phản hồi:</b> {record.danhGia.phanHoi}</div>}
          </div>
        ) : (
          <ModalForm
            title="Đánh giá chất lượng dịch vụ"
            trigger={<Button type="dashed" size="small">Gửi đánh giá</Button>}
            onFinish={async (v) => {
              setLichHen(lichHen.map((l: any) => l.id === record.id ? { ...l, danhGia: v } : l));
              return true;
            }}
          >
            <ProFormRate name="soSao" label="Mức độ hài lòng" rules={[{ required: true }]} />
            <ProFormTextArea name="binhLuan" label="Ý kiến khách hàng" rules={[{ required: true }]} />
          </ModalForm>
        )
      ) 
    },
    {
      title: 'Phản hồi từ nhân viên',
      render: (_: any, record: any) => (
        record.danhGia && !record.danhGia.phanHoi && (
          <Input.Search
            placeholder="Nhân viên phản hồi..."
            enterButton="Trả lời"
            onSearch={(val) => {
              const updated = lichHen.map((l: any) => l.id === record.id ? { ...l, danhGia: { ...l.danhGia, phanHoi: val } } : l);
              setLichHen(updated);
              message.success('Đã gửi phản hồi khách hàng');
            }}
          />
        )
      )
    }
  ];

  return <ProTable headerTitle="Phản hồi dịch vụ" dataSource={dsHoanThanh} columns={columns} rowKey="id" search={false} />;
};
export default DanhGiaDichVu;