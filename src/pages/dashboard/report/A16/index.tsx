import { ITable } from "components/table";
import React from "react";
import { useEffect } from "react";
import { useRequest } from "ahooks";
import { notification, Card } from "antd";
import InitTableHeader from "components/table-header";
import { ExportButton } from "components/index";
import { exportFromTable } from "utils/export";
import { FamilyName, FirstName, Gender, LastName, RegisterID } from "../column";
import reportA16 from "service/report/A16";
import { A16TYPE } from "service/report/A16/type";

interface DieInformation {
  form: any;
  setForm: Function;
}

const DieInformation: React.FC<DieInformation> = ({ form, setForm }) => {
  const list = useRequest(reportA16.getReportA16, {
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
          customHeaderTitle="Нас барсан үйлчлүүлэгчын мэдээ"
          hideCreate
          searchPlaceHolder="Овог, нэр , регистрийн дугаар"
          refresh={() => list.run({ ...form })}
          toolbarItems={
            <div className="flex">
              <ExportButton
                onClick={() => {
                  exportFromTable(
                    ["Байгууллагаар үйлчлүүлэгчийн шилжилт хөдөлгөөний мэдээ"],
                    window.document.getElementById("main-table") as HTMLElement,
                    window
                  );
                }}
              />
            </div>
          }
        />
      </div>
      <ITable<A16TYPE>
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
            width: 150,
            dataIndex: "list_order",
            title: "Ирсэн огноо",
          },
          {
            // width: 100,
            dataIndex: "list_order",
            title: "Нас барсан огноо",
          },
          {
            // width: 130,
            dataIndex: "list_order",
            title: "Шалтгаан",
          },
          {
            width: 150,
            dataIndex: "list_order",
            title: "Тайлбар",
          },
          {
            width: 120,
            dataIndex: "list_order",
            title: "Шүүх эмнэлэгт",
          },
          {
            width: 120,
            dataIndex: "list_order",
            title: "Оршуулгын ажил",
          },
        ]}
      />
    </Card>
  );
};

export default DieInformation;
