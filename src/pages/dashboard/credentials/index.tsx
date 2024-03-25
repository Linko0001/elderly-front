import { PlusCircleOutlined } from "@ant-design/icons";
import { ProList } from "@ant-design/pro-list";
import { useRequest } from "ahooks";
import { Button, Typography, notification } from "antd";
import { AccreditationStatus } from "config";
import dayjs from "dayjs";
import React from "react";
import { Link } from "react-router-dom";
import accreditation from "service/accreditation";
import { Accreditation } from "service/accreditation/types";
import { AccreditationStatusTag } from "utils/utils_func";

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
      <div className="flex justify-end mb-3">
        <Link to="create">
          <Button
            key="3"
            size="large"
            type="primary"
            icon={<PlusCircleOutlined rev={undefined} />}
          >
            Итгэмжлэл үүсгэх
          </Button>
        </Link>
      </div>

      <ProList<Accreditation>
        rowKey="id"
        loading={loading}
        // headerTitle="Магадлал итгэмжлэл"
        // toolBarRender={() => {
        //   return [
        //     <Link to="create">
        //       <Button
        //         key="3"
        //         type="primary"
        //         icon={<PlusCircleOutlined rev={undefined} />}
        //       >
        //         Итгэмжлэл үүсгэх
        //       </Button>
        //     </Link>,
        //   ];
        // }}
        className="crediantialsCardBody"
        dataSource={data}
        showActions="hover"
        prefixCls=""
        editable={{
          onSave: async (key, record, originRow) => {
            console.log(key, record, originRow);
            return true;
          },
        }}
        // onDataSourceChange={setDataSource}
        metas={{
          title: {
            dataIndex: "start_year",
            render: (value) => {
              return (
                <span className="font-semibold text-base">{value} он</span>
              );
            },
          },
          subTitle: {
            render: (_value, record) => {
              return AccreditationStatusTag(record.status);
            },
          },
          actions: {
            render: (text, row, index, action) => [
              <div className="flex gap-2 align-middle items-center">
                <Typography.Text className="text-base">
                  Илгээсэн:{" "}
                  <span className="font-semibold">
                    {dayjs(row.updated_at).format("YYYY-MM-DD")}
                  </span>
                </Typography.Text>
                <Typography.Text className="text-base">
                  Шийдвэрлсэн:{" "}
                  <span className="font-semibold">
                    {row.approved_date
                      ? dayjs(row.approved_date).format("YYYY-MM-DD")
                      : "-"}
                  </span>
                </Typography.Text>

                <Link to={`/dashboard/credentials/${row.id}`}>
                  <Button type="default">
                    {row.status === AccreditationStatus.Temprary
                      ? "Засварлах"
                      : "Дэлгэрэнгүй"}
                  </Button>
                </Link>
              </div>,
            ],
          },
        }}
      />
    </div>
  );
};

export default Accreditations;
