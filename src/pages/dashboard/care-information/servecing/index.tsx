import { UserOutlined } from "@ant-design/icons";
import { useRequest } from "ahooks";
import { Avatar, Card, Tooltip, notification } from "antd";
import { ExportButton, FilterForm, ITable } from "components/index";
import InitTableHeader from "components/table-header";
import dayjs from "dayjs";
import { useAtom } from "jotai";
import { FC, useEffect, useState } from "react";
import careInformation from "service/care-information";
import { ElderlyList } from "service/care-information/types";
import { exportFromTable } from "utils/export";
import { atomElderlysServicingForm } from "utils/store";
import { DetailService } from "./actions/detail";
import { MdAccessTime } from "react-icons/md";
import { TbSwitchHorizontal } from "react-icons/tb";
import { TransictionAction } from "./actions/modal";

const Servecing: FC = () => {
  const [form, setForm] = useAtom(atomElderlysServicingForm);
  const [transictionAction, setTransictionAction] = useState<ElderlyList>();

  const list = useRequest(careInformation.getElderlyList, {
    manual: true,
    onError: (err) =>
      notification.error({
        message: err.message,
      }),
  });

  const run = () => {
    list.run({
      ...form,
      status: 6, // Үйлчлүүлж байгаа үед status 6 р хүсэлт явуулна
    });
  };

  useEffect(() => {
    run();
  }, [form]);

  return (
    <div className="flex flex-col gap-4">
      <FilterForm
        initialValues={{
          ...form,
        }}
        setselecteddate={setForm}
      />
      <Card className="custom-ant-card-padding-remove">
        <div className="p-4 pb-0">
          <InitTableHeader
            customHeaderTitle="Үйлчлүүлэгчдийн жагсаалт"
            refresh={() => list.run({ ...form, status: 6 })}
            hideCreate
            toolbarItems={
              <div className="flex">
                <ExportButton
                  onClick={() => {
                    exportFromTable(
                      ["Асруулагчдын дэлгэрэнгүй мэдээлэл"],
                      window.document.getElementById(
                        "main-table"
                      ) as HTMLElement,
                      window
                    );
                  }}
                />
              </div>
            }
          />
        </div>
        <ITable<ElderlyList>
          scroll={{ x: 1300 }}
          dataSource={list?.data?.items ?? []}
          total={list.data?.total}
          loading={list.loading}
          actionWidth={100}
          form={form}
          setForm={setForm}
          refresh={(values) => list.run({ ...form, ...values })}
          columns={[
            {
              dataIndex: ["elderly", "profile", "physical_path"],
              title: "",
              align: "center",
              width: 40,
              render: (_, record) => (
                <Avatar
                  shape="circle"
                  size={25}
                  icon={<UserOutlined rev={undefined} />}
                />
              ),
            },
            {
              dataIndex: ["elderly", "family_name"],
              title: "Ургийн овог",
              align: "left",
              render: (value) => (
                <div className="flex gap-2">
                  <span className="text-xs text-[#475467] font-normal">
                    {value || "-"}
                  </span>
                </div>
              ),
            },
            {
              dataIndex: ["elderly", "last_name"],
              title: "Овог",
              align: "left",
              render: (value) => (
                <span className="text-xs text-[#475467] font-normal flex text-center">
                  {value || "-"}
                </span>
              ),
            },
            {
              dataIndex: ["elderly", "first_name"],
              title: "Нэр",
              render: (value) => (
                <span className="text-xs text-[#475467] font-normal flex text-center">
                  {value || "-"}
                </span>
              ),
            },
            {
              dataIndex: ["elderly", "rd"],
              title: "Регистрийн дугаар",
              render: (value) => (
                <span className="text-xs text-[#475467] font-normal">
                  {value || "-"}
                </span>
              ),
            },
            {
              dataIndex: ["elderly", "age"],
              title: "Нас",
              width: 50,
              render: (value) => (
                <span className="text-xs text-[#475467] font-normal">
                  {value || "-"}
                </span>
              ),
            },
            {
              dataIndex: "elderly",
              title: "Хүйс",
              align: "center",
              width: 50,
              render: (_, record) => (
                <span className="text-xs text-[#475467] font-normal">
                  {record?.elderly?.gender === 0 ? "Эр" : "Эм"}
                </span>
              ),
            },
            {
              dataIndex: ["elderly", "birth_date"],
              title: "Төрсөн огноо",
              render: (_, record) => (
                <span className="text-xs text-[#475467] font-normal">
                  {dayjs(record?.elderly?.updated_at).format("YYYY-MM-DD")}
                </span>
              ),
            },
            {
              dataIndex: ["elderly", "education"],
              title: "Боловсрол",
              render: (value) => (
                <span className="text-xs text-[#475467] font-normal">
                  {value || "-"}
                </span>
              ),
            },
          ]}
          setTransictionModal={(record) => {
            setTransictionAction(record);
          }}
          customActions={(record) => {
            return (
              <div className="flex items-center gap-4">
                <Tooltip title="Шилжүүлэх">
                  <TbSwitchHorizontal
                    size={21}
                    onClick={() => {
                      setTransictionAction(record);
                    }}
                  />
                </Tooltip>
              </div>
            );
          }}
          DetailComponent={DetailService}
        />
        <TransictionAction
          data={transictionAction}
          onCancel={() => setTransictionAction(undefined)}
          onFinish={async () => {
            run();
            setTransictionAction(undefined);
          }}
        />
      </Card>
    </div>
  );
};

export default Servecing;
