import { SendOutlined } from "@ant-design/icons";
import { useRequest } from "ahooks";
import { Button, Card, Flex } from "antd";
import { Profile } from "components/profile";
import { ITable } from "components/table";
import dayjs from "dayjs";
import { useAtom } from "jotai";
import { useEffect, useState } from "react";
import { FileInterface } from "service/file/types";
import report from "service/report";
import {
  ReportHalfYearBaseInterface,
  ReportMonthBaseInterface,
} from "service/report/types";
import { reportDetailForm } from "../../store";
import { FileDetail } from "./file";
import reportDetail from "service/report-detail";

export const ReportOtherList = () => {
  const [form] = useAtom(reportDetailForm);
  const [fileDetail, setFileDetail] = useState<FileInterface>();

  const getGeneralReport = useRequest(reportDetail.getHalfYearReportDetail, {
    manual: true,
  });

  const getReport = useRequest(report.get, { manual: true });
  const getDocument = useRequest(report.getDocument, { manual: true });

  console.log("getDocument", getDocument);

  useEffect(() => {
    if (form.reportParent) {
      getReport.run({
        month: form?.month,
        report_id: form.reportParent?.report_id,
        year: form?.year,
        isFirst: form?.isFirst,
      });
      getDocument.run(form.reportParent?.report_id);
    }
  }, [form.reportParent]);

  return (
    <div className="space-y-6">
      <Card
        className="mt-6 custom-ant-card-padding-remove  "
        title={
          <div className=" font-bold text-base text-scale-700 pl-6">
            {form.reportParent?.name}
          </div>
        }
        extra={
          <Flex align="center" gap={12} className="my-[20px] pr-6">
            <Button size="large">Шинэчлэх</Button>
            <Button type="primary" size="large">
              Тайлан илгээх <SendOutlined rev={undefined} />
            </Button>
          </Flex>
        }
      >
        {/* {getReport.data?.length === 0 && (
        <ReportDetailEmpty refresh={getReport.refresh} />
      )}
      {(getReport.data?.length || 0) > 0 && ( */}
        <ITable<ReportHalfYearBaseInterface | ReportMonthBaseInterface>
          columns={[
            {
              title: "Хавсралт файл(PDF)",
              dataIndex: "report_pdf",
              // dataIndex: ["report_pdf", "original_name"],
              key: "file",
              renderText: (value, record) =>
                (
                  <Button
                    type="text"
                    onClick={() => setFileDetail(record.report_pdf)}
                  >
                    {" "}
                    {value}
                  </Button>
                ) || "Файл үүсгээгүй байна",
            },
            {
              title: "Хавсралт файл(XLSX)",
              dataIndex: "report_excel",
              // dataIndex: ["report_excel", "original_name"],
              key: "second",
              renderText: (value, record) =>
                (
                  <Button
                    type="text"
                    onClick={() => setFileDetail(record.report_excel)}
                  >
                    {value}
                  </Button>
                ) || "Файл үүсгээгүй байна",
            },
            {
              title: "Үүсгэсэн огноо",
              dataIndex: "created_at",
              key: "created_at",
              render: (_, record) =>
                dayjs(record.created_at).format("YYYY-MM-DD"),
            },
            {
              title: "Ажилтан",
              dataIndex: "created_user",
              render: (_, record) => <Profile user={record.created_employee} />,
            },
          ]}
          actionWidth={"auto"}
          dataSource={
            ([
              {
                report_pdf: "Тайлан.pdf",
                report_excel: "Тайлан.xlsx",
                created_at: dayjs(),
              },
            ] as any) || []
          }
          // UpdateComponent={Update}
          scroll={{
            x: "max-content",
          }}
        />
        {/* )} */}
      </Card>
      {getDocument.data && (
        <FileDetail
          open={!!fileDetail}
          detail={getDocument.data}
          onCancel={() => setFileDetail(undefined)}
        />
      )}
    </div>
  );
};
