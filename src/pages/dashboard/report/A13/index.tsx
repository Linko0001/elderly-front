import { ITable } from "components/table";
import React from "react";
import { useEffect } from "react";
import { useRequest } from "ahooks";
import { Card, notification } from "antd";
import InitTableHeader from "components/table-header";
import { ExportButton } from "components/index";
import { exportFromTable } from "utils/export";
import { RegisterID, Gender, FirstName, LastName, FamilyName } from "../column";
import { A13TYPE } from "service/report/A13/type";
import reportA13 from "service/report/A13";
interface SalaryInformationProps {
  form: any;
  setForm: Function;
}
const SalaryInformation: React.FC<SalaryInformationProps> = ({
  form,
  setForm,
}) => {
  const list = useRequest(reportA13.getReportA13, {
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
          customHeaderTitle="Цалин хөслний мэдээлэл"
          hideCreate
          searchPlaceHolder="Овог, нэр , регистрийн дугаар "
          refresh={() => list.run({ ...form })}
          toolbarItems={
            <div className="flex">
              <ExportButton
                onClick={() => {
                  exportFromTable(
                    ["Үйлчлүүлэгчдийн дэлгэрэнгүй мэдээлэл"],
                    window.document.getElementById("main-table") as HTMLElement,
                    window
                  );
                }}
              />
            </div>
          }
        />
      </div>
      <ITable<A13TYPE>
        scroll={{ x: 1300 }}
        loading={list.loading}
        dataSource={list?.data?.items ?? []}
        total={list.data?.total ?? 1}
        hideAction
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
            title: "Утасны дугаар",
          },
          {
            dataIndex: "list_order",
            title: "Албан тушаал",
          },
          {
            dataIndex: "list_order",
            title: "Ажилтны төрөл",
          },
          {
            // width: 130,
            dataIndex: "list_order",
            title: "Ажилд орсон огноо",
          },
          {
            dataIndex: "list_order",
            title: "Нийт ажилласан жил",
          },
          {
            dataIndex: "list_order",
            title: "Ажилласан жил",
          },
          {
            dataIndex: "list_order",
            title: "Үндсэн цалин",
          },
          {
            dataIndex: "list_order",
            title: "Нэмэгдэл цалин",
          },
          {
            dataIndex: "list_order",
            title: "Хоол, унаа",
          },
        ]}
      />
    </Card>
  );
};

export default SalaryInformation;
