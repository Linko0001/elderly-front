import { useRequest } from "ahooks";
import { Card, notification } from "antd";
import { ExportButton, FilterForm, ITable } from "components/index";
import { useAtom } from "jotai";
import { FC, useEffect, useState } from "react";
import { exportFromTable } from "utils/export";
import InitTableHeader from "components/table-header";
import { UpdateService } from "./actons/update";
import { DetailService } from "./actons/detail/index";
import { CreateService } from "./actons/create";
import workers from "service/workers";
import { WorkerList } from "service/workers/type";
import { atomWorkersForm } from "../../../utils/store";
import dayjs from "dayjs";

const WorkersPage: FC = () => {
  const [form, setForm] = useAtom(atomWorkersForm);
  const [create, setCreate] = useState<boolean>(false);
  const list = useRequest(workers.getWorkers, {
    manual: true,
    onSuccess: (hello) => {
      console.log(hello, "hello");
    },
    onError: (err) =>
      notification.error({
        message: err.message,
      }),
  });

  useEffect(() => {
    run();
  }, [form]);

  const run = (values?: any) => {
    list.run({
      ...form,
      ...values,
    });
  };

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
            addButtonName="Нэмэх"
            customHeaderTitle="Ажилчдын жагсаалт"
            searchPlaceHolder="Овог, нэр , регистрийн дугаар "
            setCreate={setCreate}
            refresh={() => list.run({ ...form })}
            toolbarItems={
              <div className="flex">
                <ExportButton
                  onClick={() => {
                    exportFromTable(
                      ["Ажилчдын жагсаалт"],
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
        <ITable<WorkerList>
          total={list.data?.total}
          loading={list.loading}
          dataSource={list?.data?.items ?? []}
          refresh={(values) => list.run({ ...form, ...values })}
          scroll={{ x: 1300 }}
          UpdateComponent={UpdateService}
          form={form}
          setForm={setForm}
          columns={[
            {
              dataIndex: "family_name",
              title: "Ургийн овог",
              align: "left",
              render: (_, record) => (
                <div className="flex gap-2">
                  <span className="text-xs text-[#475467] font-normal">
                    {record.family_name}
                  </span>
                </div>
              ),
            },
            {
              dataIndex: "first_name",
              title: "Овог",
              align: "left",
              render: (_, record) => (
                <div className="flex gap-2">
                  <span className="text-xs text-[#475467] font-normal">
                    {record.last_name}
                  </span>
                </div>
              ),
            },
            {
              dataIndex: "last_name",
              title: "Нэр",
              render: (_, record) => (
                <span className="text-xs text-[#475467] font-normal">
                  {record.first_name}
                </span>
              ),
            },
            {
              dataIndex: "email",
              title: "Төрсөн огноо",
              render: (_, record) => (
                <span className="text-xs text-[#475467] font-normal">
                  {dayjs(record.birth_date).format("YYYY-MM-DD")}
                </span>
              ),
            },
            {
              dataIndex: "rd",
              title: "Регистрийн дугаар",
              render: (_, record) => (
                <span className="text-xs text-[#475467] font-normal">
                  {record.rd}
                </span>
              ),
            },
            {
              dataIndex: "gender",
              title: "Хүйс",
              width: 80,
              render: (_, record) => (
                <span className="text-xs text-[#475467] font-normal">
                  {record.gender === "male" ? "Эр" : "Эм"}
                </span>
              ),
            },
            {
              dataIndex: "phone",
              title: "Утасны дугаар",
              render: (_, record) => (
                <span className="text-xs text-[#475467] font-normal">
                  {record.phone}
                </span>
              ),
            },
            {
              dataIndex: "position",
              title: "Албан тушаал",
              render: (_, record) => (
                <span className="text-xs text-[#475467] font-normal">
                  {record.position}
                </span>
              ),
            },
            {
              dataIndex: "email",
              title: "Ажилтны төрөл",
              render: (_, record) => (
                <span className="text-xs text-[#475467] font-normal">
                  {record?.type || "-"}
                </span>
              ),
            },
            {
              dataIndex: "phone",
              title: "Ажилласан жил",
              render: (_, record) => (
                <span className="text-xs text-[#475467] font-normal">
                  {record?.year || "-"}
                </span>
              ),
            },
          ]}
          DetailComponent={DetailService}
          CreateComponent={CreateService}
          create={create as boolean}
          setCreate={setCreate}
          RemoveModelConfig={{
            action: workers.deleteWorkers,
            config: (record) => ({
              uniqueKey: record?.id,
              display: record?.first_name,
              title: "Remove",
            }),
          }}
        />
      </Card>
    </div>
  );
};

export default WorkersPage;
