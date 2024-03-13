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
import { useAtom } from "jotai";
import { atomTransictionMovingForm } from "utils/store";

const Moving = () => {
  const [form, setForm] = useAtom(atomTransictionMovingForm);
  const [create, setCreate] = useState<boolean>(false);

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
      movement_type: 11,
    });
  };

  useEffect(() => {
    run();
  }, [form]);

  return (
    <Card className="custom-ant-card-padding-remove">
      <div className="p-4 pb-0">
        <InitTableHeader
          customHeaderTitle="Асрамжийн газар хооронд шилжсэн  асруулагчдийн жагсаалт"
          setCreate={setCreate}
          refresh={() =>
            list.run({
              ...form,
              movement_type: 11,
            })
          }
          searchPlaceHolder="Овог, нэр , регистрийн дугаар "
          toolbarItems={
            <div className="flex">
              <ExportButton
                onClick={() => {
                  exportFromTable(
                    ["Асрамжийн газар хооронд шилжсэн  асруулагчдийн жагсаалт"],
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
        DetailComponent={DetailService}
        CreateComponent={CreateService}
        form={form}
        setForm={setForm}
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
            width: 100,
            dataIndex: "list_order",
            title: "Үйлчилгээний төрөл",
          },
          {
            width: 100,
            dataIndex: "list_order",
            title: "Хаашаа шилжсэн",
          },
          {
            // width: 130,
            dataIndex: "list_order",
            title: "Төлөв",
          },
          {
            width: 150,
            dataIndex: "list_order",
            title: "Шилжсэн огноо",
          },
        ]}
      />
    </Card>
  );
};

export default Moving;
