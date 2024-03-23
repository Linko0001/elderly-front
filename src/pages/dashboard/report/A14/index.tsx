import { ITable } from "components/table";
import React from "react";
import { useEffect } from "react";
import { useRequest } from "ahooks";
import { notification, Card } from "antd";
import InitTableHeader from "components/table-header";
import { ExportButton } from "components/index";
import { exportFromTable } from "utils/export";
import { FamilyName, FirstName, Gender, LastName, RegisterID } from "../column";
import reportA14 from "service/report/A14";
import { A14TYPE } from "service/report/A14/type";

interface ReportOfCareGivers {
  form: any;
  setForm: Function;
}

const ReportOfCareGivers: React.FC<ReportOfCareGivers> = ({
  form,
  setForm,
}) => {
  const list = useRequest(reportA14.getReportA14, {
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
          customHeaderTitle="Байгууллагаар үйлчлүүлэгчийн жилийн мэдээ"
          hideCreate
          searchPlaceHolder="Овог, нэр , регистрийн дугаар"
          refresh={() => list.run({ ...form })}
          toolbarItems={
            <div className="flex">
              <ExportButton
                onClick={() => {
                  exportFromTable(
                    ["Байгууллагаар үйлчлүүлэгчийн жилийн мэдээ"],
                    window.document.getElementById("main-table") as HTMLElement,
                    window
                  );
                }}
              />
            </div>
          }
        />
      </div>
      <ITable<A14TYPE>
        scroll={{ x: 1300 }}
        hideAction
        loading={list.loading}
        dataSource={list?.data?.items ?? []}
        total={list.data?.total}
        form={form}
        setForm={setForm}
        refresh={(values) => list.run({ ...form, ...values })}
        columns={[
          {
            title: "Ерөнхий мэдээлэл",
            children: [
              FamilyName,
              LastName,
              FirstName,
              RegisterID,
              {
                width: 100,
                dataIndex: "list_order",
                title: "Төрсөн огноо",
              },
              {
                width: 100,
                dataIndex: "list_order",
                title: "Нас",
              },
              Gender,
              {
                width: 100,
                dataIndex: "list_order",
                title: "Төрөл",
              },
              {
                width: 100,
                dataIndex: "list_order",
                title: "Боловсрол",
              },
              {
                width: 100,
                dataIndex: "list_order",
                title: "Гэрлэлтийн байдал",
              },
              {
                width: 100,
                dataIndex: "list_order",
                title: "Хүүхдийн тоо",
              },
            ],
          },
          {
            title: "Үндсэн харьяалал",
            children: [
              {
                width: 120,
                dataIndex: "list_order",
                title: "Аймаг / Нийслэл",
              },
              {
                width: 130,
                dataIndex: "list_order",
                title: "Сум / Дүүрэг",
              },
              {
                width: 130,
                dataIndex: "list_order",
                title: "Баг / Хороо",
              },
              {
                dataIndex: "list_order",
                title: "Хаяг",
              },
            ],
          },
          {
            title: "Өмнө амьдарч байсан хаяг",
            children: [
              {
                width: 120,
                dataIndex: "list_order",
                title: "Аймаг / Нийслэл",
              },
              {
                width: 130,
                dataIndex: "list_order",
                title: "Сум / Дүүрэг",
              },
              {
                width: 130,
                dataIndex: "list_order",
                title: "Баг / Хороо",
              },
              {
                width: 130,
                dataIndex: "list_order",
                title: "Хаяг",
              },
            ],
          },
          {
            title: "Эрүүл мэндийн байдал",
            children: [
              {
                width: 120,
                dataIndex: "list_order",
                title: "Байнгын асаргаа",
              },
              {
                width: 130,
                dataIndex: "list_order",
                title: "Архаг хууч өвчтэй эсэх",
              },
            ],
          },
          {
            title: "Нийгмийн даатгал",
            children: [
              {
                width: 100,
                dataIndex: "list_order",
                title: "Тэтгэвэр",
              },
              {
                width: 100,
                dataIndex: "list_order",
                title: "Халамж",
              },
              {
                width: 150,
                dataIndex: "list_order",
                title: "Халамжийн бусад үйлчилгээ",
              },
              {
                width: 100,
                dataIndex: "list_order",
                title: "Даатгалын хөнгөлөлт",
              },
              {
                width: 100,
                dataIndex: "list_order",
                title: "Халамжийн хөнгөлөлт",
              },
              {
                width: 100,
                dataIndex: "list_order",
                title: "Амралт сувилал",
              },
            ],
          },
        ]}
      />
    </Card>
  );
};

export default ReportOfCareGivers;
