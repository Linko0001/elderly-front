import { ProList } from '@ant-design/pro-list';
import { useRequest } from 'ahooks';
import { Button, Typography, notification } from 'antd';
import dayjs from 'dayjs';
import React, { useState } from "react";
import accreditation from 'service/accreditation';
import { Accreditation } from 'service/accreditation/types';
import { AccreditationStatusTag } from 'utils/utils_func';

const Accreditations: React.FC = () => {
  const {
    data,
    loading,
    run: fetch,
  } = useRequest(accreditation.list, {
    onError: (err) =>
      notification.error({
        message: err.message,
      }),
  });

  return (
    <div>
      <ProList<Accreditation>
        rowKey="id"
        loading={loading}
        headerTitle="Магадлал итгэмжлэл"
        dataSource={data}
        showActions="hover"
        editable={{
          onSave: async (key, record, originRow) => {
            console.log(key, record, originRow);
            return true;
          },
        }}
        // onDataSourceChange={setDataSource}
        metas={{
          title: {
            dataIndex: 'year',
            render: (value) => {
              return <span className='font-semibold text-base'>{value} он</span>
            },
          },
          subTitle: {
            render: (_value, record) => {
              return AccreditationStatusTag(record.status)
            },
          },
          actions: {
            render: (text, row, index, action) => [
              <div className='flex gap-2 align-middle items-center'>
                <Typography.Text className='text-base'>Илгээсэн: <span className='font-semibold'>{dayjs(row.updated_at).format("YYYY-MM-DD")}</span></Typography.Text>
                <Typography.Text className='text-base'>Шийдвэрлсэн: <span className='font-semibold'>{row.approved_date ? dayjs(row.approved_date).format("YYYY-MM-DD") : '-'}</span></Typography.Text>
                <Button type="default">
                  Дэлгэрэнгүй
                </Button>
              </div>
            ],
          },
        }}
      />
    </div>
  );
};

export default Accreditations;
