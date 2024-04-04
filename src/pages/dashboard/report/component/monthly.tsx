import { useRequest } from "ahooks";
import { Card } from "antd";
import { ExportButton, ITable } from "components/index";
import SymbolInformation from "components/symbol-information";
import InitTableHeader from "components/table-header";
import { useAtom } from "jotai";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import report from "service/report";
import { ReportMonthlyInterface } from "service/report/types";
import { exportFromTable } from "utils/export";
import { reportForm } from "../store";
import { PlanTypeRender } from "./plan-type-render";
import StatusRender from "./status-render";

export interface DataInterface {
  title: string;
  type: string;
  hugatsaa: string;
  "1sar": number;
  "2sar": number;
  "3sar": number;
  "4sar": number;
  "5sar": number;
  "6sar": number;
  "7sar": number;
  "8sar": number;
  "9sar": number;
  "10sar": number;
  "11sar": number;
  "12sar": number;
}

const Monthly: React.FC = () => {
  const [form] = useAtom(reportForm);
  const navigate = useNavigate();

  const list = useRequest(report.listMonthly, {
    manual: true,
  });

  useEffect(() => {
    list.run({ ...form });
  }, []);

  return (
    <Card bodyStyle={{ padding: 0 }} className="mt-4">
      <div style={{ borderBottom: "1px solid #EAECF0" }} className="mt-3 mx-5">
        <InitTableHeader
          customHeaderTitle="Сар бүр"
          hideCreate
          refresh={list.refresh}
          toolbarItems={
            <div className="flex gap-2">
              <ExportButton
                onClick={() => {
                  exportFromTable(
                    ["Ажилчдын жагсаалт"],
                    window.document.getElementById("main-table") as HTMLElement,
                    window
                  );
                }}
              />
              <SymbolInformation />
            </div>
          }
          search={""}
        />
      </div>

      <ITable<ReportMonthlyInterface>
        create={false}
        columns={[
          {
            title: "Нэр",
            dataIndex: "name",
          },
          {
            title: "Төрөл",
            dataIndex: "plan_type",
            width: 100,
            render: (_, record) => <PlanTypeRender report={record} />,
          },
          {
            title: "Мэдээлэл оруулах хугацаа",
            dataIndex: "monthly_day",
            width: 200,
            render: (_, record) => `Сар бүрийн ${record.monthly_day}-ны дотор`,
          },
          ...(Array.from({ length: 12 }, (_, i) => ({
            title: `${i + 1} сар`,
            dataIndex: ["months", i, "status"],
            width: 50,
            align: "center",
            renderText: (value: any, record: ReportMonthlyInterface) => (
              <StatusRender
                status={value}
                navigate={() =>
                  navigate(`/dashboard/report/${record.report_id}`, {
                    state: {
                      report: record,
                      reportMonth: record.months[i],
                      month: i + 1,
                      code: record.code,
                    },
                  })
                }
                month={i + 1}
              />
            ),
          })) as any),
        ]}
        loading={list.loading}
        pagination={false}
        hidePagination
        dataSource={list.data || []}
        hideAction
        scroll={{
          x: "max-content",
        }}
      />
    </Card>
  );
};

export default Monthly;
