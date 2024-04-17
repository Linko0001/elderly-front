import { useRequest } from "ahooks";
import { Card } from "antd";
import { ITable } from "components/index";
import SymbolInformation from "components/symbol-information";
import InitTableHeader from "components/table-header";
import { useAtom } from "jotai";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import report from "service/report";
import { ReportHalfYearInterface } from "service/report/types";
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

  const navigation = (record: ReportHalfYearInterface, month: number) => {
    navigate(`/dashboard/report/${record.report_id}`, {
      state: {
        report: record,
        reportMonth: record?.half_year[month],
        month,
        code: record.code,
      },
    });
  };

  return (
    <Card bodyStyle={{ padding: 0 }} className="py-4 " bordered={false}>
      <InitTableHeader
        search=""
        customHeaderTitle="Хагас жил бүр"
        hideCreate
        refresh={list.refresh}
        hideFormFilter
        fileName="Хагас жил бүр"
        toolbarItems={<SymbolInformation />}
      />

      <ITable<ReportHalfYearInterface>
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
            width: 300,
            render: (_, record) =>
              `${record.half_year_month_start} сарын ${record.half_year_month_start_day} болон ${record.half_year_month_end} сарын ${record.half_year_month_end_day}-н дотор`,
          },
          {
            title: "Хагас жил",
            dataIndex: ["half_year", 0, "status"],
            renderText: (value, record) => (
              <StatusRender
                status={value}
                month={1}
                navigate={() => navigation(record, 0)}
              />
            ),
          },
          {
            title: "Жилийн эцэс",
            dataIndex: ["half_year", 1, "status"],
            renderText: (value, record) => (
              <StatusRender
                status={value}
                month={2}
                navigate={() => navigation(record, 1)}
              />
            ),
          },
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
