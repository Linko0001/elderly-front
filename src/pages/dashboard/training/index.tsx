import { useRequest } from "ahooks";
import { Card, notification } from "antd";
import { ExportButton, FilterForm, ITable } from "components/index";
import { useAtom } from "jotai";
import { FC, useEffect, useState } from "react";
import { exportFromTable } from "utils/export";
import { UpdateService } from "./actions/update";
import { DetailService } from "./actions/detail";
import { CreateService } from "./actions/create";
import InitTableHeader from "components/table-header";
import { atomWorkersForm } from "utils/store";
import training from "service/training";
import { TrainingList } from "service/training/type";

const TrainingPage: FC = () => {
  const [form, setForm] = useAtom(atomWorkersForm);
  const [create, setCreate] = useState<boolean>(false);

  const list = useRequest(training.getTraining, {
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
        setSelectedDate={setForm}
      />
      <Card className="custom-ant-card-padding-remove">
        <div className="p-4 pb-0">
          <InitTableHeader
            addButtonName="Нэмэх"
            customHeaderTitle="Ажилчдын сургалтанд хамрагдсан судалгаа"
            searchPlaceHolder="Овог, нэр , албан тушаал "
            setCreate={setCreate}
            refresh={() => list.run({ ...form })}
            toolbarItems={
              <div className="flex">
                <ExportButton
                  onClick={() => {
                    exportFromTable(
                      ["Ажилчдын сургалтанд хамрагдсан судалгаа"],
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
        <ITable<TrainingList>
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
              dataIndex: "title",
              title: "Овог",
              align: "left",
              render: (_, record) => (
                <div className="flex gap-2">
                  <span className="">{record.title}</span>
                </div>
              ),
            },
            {
              dataIndex: "category",
              title: "Нэр",
              //   render: (_, record) => (
              //     <span className="">{record.category}</span>
              //   ),
            },
            {
              dataIndex: "email",
              title: "Албан тушаал",
              render: (_, record) => (
                <span className="text-md text-gray-900 font-medium">
                  {record.email} -
                </span>
              ),
            },
            {
              dataIndex: "phone",
              title: "Ажилласан жил",
              render: (_, record) => (
                <span className="text-md text-gray-900 font-medium">
                  {record.phone} -
                </span>
              ),
            },
            {
              dataIndex: "phone",
              title: "Сургалтанд суусан огноо",
              render: (_, record) => (
                <span className="text-md text-gray-900 font-medium">
                  {record.phone} -
                </span>
              ),
            },
            {
              dataIndex: "phone",
              title: "Сургалтын нэр",
              render: (_, record) => (
                <span className="text-md text-gray-900 font-medium">
                  {record.phone} -
                </span>
              ),
            },
            {
              dataIndex: "phone",
              title: "Хугацаа /хоног/",
              render: (_, record) => (
                <span className="text-md text-gray-900 font-medium">
                  {record.phone} -
                </span>
              ),
            },
            {
              dataIndex: "phone",
              title: "Сертификаттай эсэх",
              render: (_, record) => (
                <span className="text-md text-gray-900 font-medium">
                  {record.phone} -
                </span>
              ),
            },
          ]}
          DetailComponent={DetailService}
          CreateComponent={CreateService}
          create={create as boolean}
          setCreate={setCreate}
          RemoveModelConfig={{
            // action: workers.deleteWorkers,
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

export default TrainingPage;
