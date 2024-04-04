import { useRequest } from "ahooks";
import { Card } from "antd";
import { ExportButton, ITable } from "components/index";
import SymbolInformation from "components/symbol-information";
import InitTableHeader from "components/table-header";
import { useAtom } from "jotai";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import report from "service/report";
import { ReportHalfYearInterface } from "service/report/types";
import { exportFromTable } from "utils/export";
import { reportForm } from "../store";
import { PlanTypeRender } from "./plan-type-render";
import StatusRender from "./status-render";

export interface DataInterface {
  title: string;
  type: string;
  hugatsaa: string;
  half_year: number;
  end_year: number;
}

const HalfYear: React.FC = () => {
  const [form] = useAtom(reportForm);
  const navigate = useNavigate();

  const list = useRequest(report.listHalfYear, {
    manual: true,
  });

  useEffect(() => {
    list.run({ ...form });
  }, []);
  return (
    <Card bodyStyle={{ padding: 0 }} className="mt-4 p-2 ">
      <div style={{ borderBottom: "1px solid #EAECF0" }} className="mt-3 mx-5">
        <InitTableHeader
          search=""
          customHeaderTitle="Хагас жил бүр"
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
        />
      </div>

      <ITable<ReportHalfYearInterface>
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
            renderText: (_, record) => <PlanTypeRender report={record} />,
          },
          {
            title: "Мэдээлэл оруулах хугацаа",
            dataIndex: "monthly_day",
            width: 200,
            render: (_, record) =>
              `${record.half_year_month_start} сарын ${record.half_year_month_start_day} болон ${record.half_year_month_end} сарын ${record.half_year_month_end_day}-н дотор`,
          },
          ...(Array.from({ length: 2 }, (_, i) => ({
            title: `${i + 1} сар`,
            dataIndex: ["half_year", i, "status"],
            width: 50,
            align: "center",
            renderText: (value: any, record: ReportHalfYearInterface) => (
              <StatusRender
                month={i + 1}
                status={value}
                navigate={() =>
                  navigate(`/dashboard/report/${record.report_id}`, {
                    state: {
                      report: record,
                      reportMonth: record?.half_year[i],
                      month: i + 1,
                      code: record.code,
                    },
                  })
                }
              />
            ),
          })) as any),
        ]}
        hidePagination
        pagination={false}
        loading={list.loading}
        dataSource={list.data}
        scroll={{
          x: "max-content",
        }}
        hideAction
      />
    </Card>
  );
};

export default HalfYear;
