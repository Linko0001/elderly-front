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
import { atomTransictionOwnRequestForm } from "utils/store";
import { useAtom } from "jotai";

const OwnRequest = () => {
  const [create, setCreate] = useState<boolean>(false);
  const [form, setForm] = useAtom(atomTransictionOwnRequestForm);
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
      movement_type: 12,
    });
  };

  useEffect(() => {
    run();
  }, [form]);

  return (
    <Card className="custom-ant-card-padding-remove">
      <div className="p-4 pb-0">
        <InitTableHeader
          customHeaderTitle="Өөрийн хүсэлтээр гарсан асруулагчдийн жагсаалт"
          setCreate={setCreate}
          searchPlaceHolder="Овог, нэр , регистрийн дугаар "
          refresh={() =>
            list.run({
              ...form,
              movement_type: 12,
            })
          }
          toolbarItems={
            <div className="flex">
              <ExportButton
                onClick={() => {
                  exportFromTable(
                    ["Өөрийн хүсэлтээр гарсан асруулагчдийн жагсаалт"],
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
        create={create as boolean}
        setForm={setForm}
        setCreate={setCreate}
        actionWidth={100}
        columns={[
          FamilyName,
          LastName,
          FirstName,
          RegisterID,
          Gender,
          ProductColumnLimitation,
          {
            dataIndex: "list_order",
            title: "Боловсрол",
          },
          {
            dataIndex: "list_order",
            title: "Шалтгаан",
          },
          {
            // width: 130,
            dataIndex: "list_order",
            title: "Үйлчилгээний төрөл",
          },
          {
            dataIndex: "list_order",
            title: "Төлөв",
          },
          {
            dataIndex: "list_order",
            title: "Төлөв",
          },
          {
            dataIndex: "list_order",
            title: "Гарсан огноо",
          },
        ]}
      />
    </Card>
  );
};

export default OwnRequest;
