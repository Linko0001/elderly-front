import { ITable } from "components/table";
import React from "react";
import { useEffect } from "react";
import { useRequest } from "ahooks";
import { notification, Card } from "antd";
import InitTableHeader from "components/table-header";
import { ExportButton } from "components/index";
import { exportFromTable } from "utils/export";
import { FamilyName, FirstName, Gender, LastName, RegisterID } from "../column";
import reportA15 from "service/report/A15";
import { A15TYPE } from "service/report/A15/type";

interface MovingInformation {
  form: any;
  setForm: Function;
}

const MovingInformation: React.FC<MovingInformation> = ({ form, setForm }) => {
  const list = useRequest(reportA15.getReportA15, {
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
    <Card className="custom-ant-card-padding-remove">
      <div className="p-4 pb-0">
        <InitTableHeader
          customHeaderTitle="Байгууллагаар үйлчлүүлэгчийн шилжилт хөдөлгөөний мэдээ "
          hideCreate
          searchPlaceHolder="Овог, нэр , регистрийн дугаар"
          refresh={() => list.run({ ...form })}
          toolbarItems={
            <div className="flex">
              <ExportButton
                onClick={() => {
                  exportFromTable(
                    ["Байгууллагаар үйлчлүүлэгчийн шилжилт хөдөлгөөний мэдээ "],
                    window.document.getElementById("main-table") as HTMLElement,
                    window
                  );
                }}
              />
            </div>
          }
        />
      </div>
      <ITable<A15TYPE>
        scroll={{ x: 1300 }}
        hideAction
        loading={list.loading}
        dataSource={list?.data?.items ?? []}
        total={list.data?.total}
        form={form}
        setForm={setForm}
        refresh={(values) => list.run({ ...form, ...values })}
        columns={[
          FamilyName,
          LastName,
          FirstName,
          RegisterID,
          Gender,
          {
            dataIndex: "list_order",
            title: "Шилжсэн огноо",
          },
          {
            dataIndex: "list_order",
            title: "Шилжсэн төрөл",
          },
          {
            dataIndex: "list_order",
            title: "Шилжсэн газар",
          },
          {
            // width: 130,
            dataIndex: "list_order",
            title: "Шилжсэн шалтгаан",
          },
          {
            dataIndex: "list_order",
            title: "Шилжсэн шалтгаан",
          },
        ]}
      />
    </Card>
  );
};

export default MovingInformation;
