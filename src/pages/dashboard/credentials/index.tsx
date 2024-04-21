import { ArrowRightOutlined, PlusCircleOutlined } from "@ant-design/icons";
import { ProList } from "@ant-design/pro-list";
import { useRequest } from "ahooks";
import { Button, Typography, notification } from "antd";
import { AccreditationStatus } from "config";
import dayjs from "dayjs";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import accreditation from "service/accreditation";
import { Accreditation } from "service/accreditation/types";
import { AccreditationStatusTag } from "utils/utils_func";
import { Detail } from "./detail";

const Accreditations: React.FC = () => {
  const [isModalOpen, setModalOpen] = useState<Accreditation | undefined>(undefined);
  const [view, setView] = useState<Accreditation | undefined>(undefined);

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

  const accreditationData = useRequest(accreditation.get, {
    manual: true,
    onSuccess: (data) => {
      setModalOpen(data);
    },
    onError: (err) =>
      notification.error({
        message: err.message,
      }),
  });

  // const accreditationData = useRequest(accreditation.get, {
  //   manual: true,
  //   onError: (err) =>
  //     notification.error({
  //       message: err.message,
  //     }),
  // });

  const sendRequest = useRequest(accreditation.sendRequest, {
    manual: true,
    onSuccess: () => {
      notification.success({
        message: "Амжилттай хүсэлт илгээлээ",
      });
      fetch({} as any);
    },
    onError: (err) =>
      notification.error({
        message: err.message,
      }),
  });

  return (
    <div>
      <div className="flex justify-end mb-3 mt-4">
        <Link to="create">
          <Button
            key="3"
            size="large"
            type="primary"
            disabled={
              data?.length !== 0
              // ||
              // (dayjs().toDate().getFullYear() === data?.pop()?.end_year
              //   ? false
              //   : true)
            }
            icon={<PlusCircleOutlined rev={undefined} />}
          >
            Итгэмжлэл үүсгэх
          </Button>
        </Link>
      </div>

      <ProList<Accreditation>
        rowKey="id"
        loading={loading}
        className="crediantialsCardBody rounded-lg"
        dataSource={data}
        showActions="hover"
        prefixCls=""
        editable={{
          onSave: async (key, record, originRow) => {
            return true;
          },
        }}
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
              <div className="flex gap-2 align-middle items-center ">
                {row.status !== AccreditationStatus.Temprary ? (
                  <Typography.Text className="text-base">
                    Илгээсэн:{" "}
                    <span className="font-semibold">
                      {dayjs(row.updated_at).format("YYYY-MM-DD")}
                    </span>
                  </Typography.Text>
                ) : (
                  <Typography.Text className="text-base">
                    Хадгалсан:
                    <span className="font-semibold">
                      {dayjs(row.updated_at).format("YYYY-MM-DD")}
                    </span>
                  </Typography.Text>
                )}

                {row.status !== AccreditationStatus.Temprary &&
                  row.status !== AccreditationStatus.SentRequest && (
                    <Typography.Text className="text-base">
                      Шийдвэрлэсэн:{" "}
                      {row.status === AccreditationStatus.Approved ? (
                        <span className="font-semibold">
                          {row.approved_date
                            ? dayjs(row.approved_date).format("YYYY-MM-DD")
                            : "-"}
                        </span>
                      ) : (
                        <span className="font-semibold">
                          {row.updated_at
                            ? dayjs(row.updated_at).format("YYYY-MM-DD")
                            : "-"}
                        </span>
                      )}
                    </Typography.Text>
                  )}

                {row.status === AccreditationStatus.Temprary ?
                  <Link to={`/dashboard/credentials/${row.id}`}>
                    <Button type="default" size="large">
                      Засварлах
                    </Button>
                  </Link> : <Link to={`/dashboard/credentials/view/${row.id}`}>
                    <Button type="default" size="large">
                      Дэлгэрэнгүй
                    </Button>
                  </Link>}


                {(row.status === AccreditationStatus.Temprary ||
                  row.status === AccreditationStatus.Rejected) && (
                    <Button
                      type="primary"
                      size="large"
                      // icon={<ArrowRightOutlined rev="" />}
                      onClick={() => sendRequest.run(row.id)}
                    >
                      {row.status === AccreditationStatus.Rejected
                        ? "Дахин илгээх"
                        : "Хүсэлт илгээх"}
                      <ArrowRightOutlined rev="" />
                    </Button>
                  )}
                {row.status === AccreditationStatus.Approved && (
                  <Button
                    type="primary"
                    size="large"
                    onClick={() => accreditationData.run(row.id)}
                  >
                    Гэрчилгээ харах
                  </Button>
                )}
              </div>,
            ],
          },
        }}
      />

      <Detail data={isModalOpen} onCancel={() => setModalOpen(undefined)} />
      {/* <View data={isModalOpen} onCancel={() => setModalOpen(undefined)} /> */}
    </div>
  );
};

export default Accreditations;
