import { useRequest } from "ahooks";
import { Avatar, Card, Tag, notification } from "antd";
import { ExportButton, FilterForm } from "components/index";
import { ITable } from "components/table";
import InitTableHeader from "components/table-header";
import { TransictionsStatus } from "config";
import { useAtom } from "jotai";
import moment from "moment";
import { useEffect, useState } from "react";
import file from "service/file";
import transictions from "service/transictions";
import { Transictionstypelist } from "service/transictions/types";
import { exportFromTable } from "utils/export";
import { atomTransictionAllForm } from "utils/store";
import { CreateService } from "./actions/create";
import { DetailService } from "./actions/detail";

const All = () => {
  const [form, setForm] = useAtom(atomTransictionAllForm);
  const [create, setCreate] = useState<boolean>(false);
  const [filter, setFilter] = useState<any>({
    page: 0,
    pageSize: 20,
  });

  const getColor = (status: number) => {
    switch (status) {
      case 11:
        return "#FFFAEB";
      case 14:
        return "#B42318";
      case 13:
        return "#FFFAEB";
      case 12:
        return "#50A1FF";
      default:
        return "#FFFAEB";
    }
  };

  const list = useRequest(transictions.list, {
    manual: true,
    onError: (err) =>
      notification.error({
        message: err.message,
      }),
  });

  const run = (values?: any) => {
    list.run({
      ...form,
      ...values,
    });
  };

  useEffect(() => {
    run();
  }, [form]);

  return (
    <div className="flex flex-col gap-4">
      <FilterForm
        initialValues={{
          ...filter,
        }}
        setselecteddate={setForm}
      />
      <Card className="custom-ant-card-padding-remove">
        <div className="p-4 pb-0">
          <InitTableHeader
            customHeaderTitle="Үйлчлүүлэгчдийн жагсаалт"
            setCreate={setCreate}
            searchPlaceHolder="Овог, нэр , регистрийн дугаар "
            refresh={() => list.run({ ...form })}
            toolbarItems={
              <div className="flex">
                <ExportButton
                  onClick={() => {
                    exportFromTable(
                      ["Үйлчлүүлэгчдийн жагсаалт"],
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
        <ITable<Transictionstypelist>
          scroll={{ x: 1400 }}
          total={list.data?.total}
          loading={list.loading}
          dataSource={list?.data?.items ?? []}
          refresh={(values) => list.run({ ...form, ...values })}
          DetailComponent={DetailService}
          CreateComponent={CreateService}
          form={form}
          setForm={setForm}
          create={create as boolean}
          setCreate={setCreate}
          actionWidth={80}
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
                  src={file.fileToUrl(record?.profile?.physical_path || "AS")}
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
              dataIndex: ["elderly", "first_name"],
              title: "Нэр",
              align: "left",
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
                <span className="text-xs text-[#475467] font-normal flex text-center">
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
              dataIndex: ["elderly", "gender"],
              title: "Хүйс",
              width: 50,
              align: "center",
              render: (_, record) => (
                <span className="text-xs text-[#475467] font-normal">
                  {record?.elderly?.gender === 0 ? "Эр" : "Эм"}
                </span>
              ),
            },
            {
              dataIndex: ["elderly", "education"],
              title: "Боловсрол",
              align: "center",
              render: (value) => (
                <span className="text-xs text-[#475467] font-normal">
                  {value || "-"}
                </span>
              ),
            },
            {
              dataIndex: "movement_type",
              title: "Төрөл",
              align: "center",
              render: (value) => (
                <span className="text-xs text-[#475467] font-normal">
                  <Tag color={getColor(value as number)}>
                    <span className="text-xs text-[#black] font-normal">
                      {
                        (TransictionsStatus as { [key: string]: string })[
                          value as number
                        ]
                      }
                    </span>
                  </Tag>
                </span>
              ),
            },
            {
              dataIndex: "unique_number",
              title: "Дугаар",
              align: "center",
              render: (value) => (
                <span className="text-xs text-[#475467] font-normal">
                  {value || "-"}
                </span>
              ),
            },
            {
              dataIndex: "received_employees",
              title: "Бүртгэсэн ажилтан",
              align: "center",
              render: (value) => (
                <span className="text-xs text-[#475467] font-normal">
                  {value || "-"}
                </span>
              ),
            },
            {
              dataIndex: ["elderly", "updated_at"],
              title: "Бүртгэсэн огноо",
              align: "center",
              render: (value) => (
                <span className="text-xs text-[#475467] font-normal">
                  {moment(value || 0).format("YYYY-MM-DD HH:mm:ss") || "-"}
                </span>
              ),
            },
          ]}
        />
      </Card>
    </div>
  );
};

export default All;
