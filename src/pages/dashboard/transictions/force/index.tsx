import { useRequest } from "ahooks";
import { Card, notification } from "antd";
import { ExportButton } from "components/index";
import { ITable } from "components/table";
import InitTableHeader from "components/table-header";
import { useEffect, useState } from "react";
import transictions from "service/transictions";
import { exportFromTable } from "utils/export";
import {
  FamilyName,
  FirstName,
  Gender,
  LastName,
  ProductColumnLimitation,
  RegisterID,
} from "../column";
import { CreateService } from "./actions/create";
import { DetailService } from "./actions/detail";
import { atomTransictionForceForm } from "utils/store";
import { useAtom } from "jotai";

const Force = () => {
  const [create, setCreate] = useState<boolean>(false);
  const [form, setForm] = useAtom(atomTransictionForceForm);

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
      movement_type: 13,
    });
  };

  useEffect(() => {
    run();
  }, [form]);

  return (
    <Card className="custom-ant-card-padding-remove">
      <div className="p-4 pb-0">
        <InitTableHeader
          customHeaderTitle="Албадан гаргасан асруулагчдийн жагсаалт"
          setCreate={setCreate}
          searchPlaceHolder="Овог, нэр , регистрийн дугаар "
          refresh={() =>
            list.run({
              ...form,
              movement_type: 13,
            })
          }
          toolbarItems={
            <div className="flex">
              <ExportButton
                onClick={() => {
                  exportFromTable(
                    ["Албадан гаргасан асруулагчдийн жагсаалт"],
                    window.document.getElementById("main-table") as HTMLElement,
                    window
                  );
                }}
              />
            </div>
          }
        />
      </div>
      <ITable<any>
        scroll={{ x: 2000 }}
        total={list.data?.total}
        loading={list.loading}
        dataSource={list?.data?.items ?? []}
        refresh={(values) => list.run({ ...form, ...values })}
        setForm={setForm}
        DetailComponent={DetailService}
        CreateComponent={CreateService}
        create={create as boolean}
        setCreate={setCreate}
        columns={[
          FamilyName,
          LastName,
          FirstName,
          RegisterID,
          Gender,
          ProductColumnLimitation,
          {
            dataIndex: "list_order",
            title: "Үйлчилгээний төрөл",
          },
          {
            width: 100,
            dataIndex: "list_order",
            title: "Шалтгаан",
          },
          {
            // width: 130,
            dataIndex: "list_order",
            title: "Гаргасан огноо",
          },
        ]}
      />
    </Card>
  );
};

export default Force;
