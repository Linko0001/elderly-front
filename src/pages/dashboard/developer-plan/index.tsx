import { Button, Card, notification } from "antd";
import { ExportButton, ITable } from "components/index";
import { IModalForm } from "components/modal";
import InitTableHeader from "components/table-header";
import { useEffect, useState } from "react";
import { exportFromTable } from "utils/export";
import { CreateForm } from "./action/create";
import developerPlan from "service/developer-plan";
import { useRequest } from "ahooks";
import { EditForm } from "./action/edit";
import { atomWorkersForm } from "utils/store";
import { useAtom } from "jotai";
import { PlanList } from "service/developer-plan/type";

const DeveloperPlan: React.FC = () => {
  const [form, setForm] = useAtom(atomWorkersForm);
  const [create, setCreate] = useState<boolean>(false);

  const list = useRequest(developerPlan.list, {
    manual: true,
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
    <Card
      className="custom-ant-card-padding-border-remove mt-7"
      loading={list?.loading}
    >
      <div className="p-4">
        <InitTableHeader
          customHeaderTitle="Хөгжлийн төлөвлөгөө"
          hideSearch
          refresh={() => list.run({ ...form })}
          addButtonName={"Нэмэх"}
          setCreate={setCreate}
          toolbarItems={
            <div className="flex">
              <ExportButton
                onClick={() => {
                  exportFromTable(
                    ["Хөгжлийн төлөвлөгөө"],
                    window.document.getElementById("main-table") as HTMLElement,
                    window
                  );
                }}
              />
            </div>
          }
          hideFormFilter={true}
        />
      </div>
      <div>
        <ITable<PlanList>
          scroll={{ x: 1200 }}
          dataSource={list?.data?.items ?? []}
          total={list?.data?.total}
          loading={list?.loading}
          UpdateComponent={EditForm}
          refresh={(values) => list.run({ ...form, ...values })}
          setForm={setForm}
          columns={[
            {
              title: "Бүтэц",
              dataIndex: "structure",
              key: "structure",
              align: "center",
              render: (value) => (
                <span className="text-xs text-[#475467] font-normal">
                  {value || "-"}
                </span>
              ),
            },
            {
              title: "Зорилт",
              dataIndex: "purpose",
              key: "purpose",
              align: "center",
              render: (value) => (
                <span className="text-xs text-[#475467] font-normal">
                  {value || "-"}
                </span>
              ),
            },
            {
              title: "Үйл ажиллагаа",
              dataIndex: "activity",
              key: "activity",
              align: "center",
              render: (value) => (
                <span className="text-xs text-[#475467] font-normal">
                  {value || "-"}
                </span>
              ),
            },
            {
              title: "Хугацаа",
              dataIndex: "duration",
              key: "duration",
              align: "center",
              render: (value) => (
                <span className="text-xs text-[#475467] font-normal">
                  {value || "-"}
                </span>
              ),
            },
          ]}
          CreateComponent={CreateForm}
          setCreate={setCreate}
          form={form}
          create={create}
          RemoveModelConfig={{
            action: developerPlan.deletePlan,
            config: (record) => ({
              uniqueKey: record?.id,
              display: record?.structure,
              title: "Remove",
            }),
          }}
        />
      </div>
    </Card>
  );
};

export default DeveloperPlan;
