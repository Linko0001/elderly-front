import { SendOutlined } from "@ant-design/icons";
import { Button, Card, Flex } from "antd";
import { ITable } from "components/table";
import { ReportDetailEmpty } from "../empty";
import dayjs from "dayjs";
import { Profile } from "components/profile";
import { Update } from "../update";
import { useAtom } from "jotai";
import { reportDetailForm } from "../../store";
import {
  ReportHalfYearBaseInterface,
  ReportMonthBaseInterface,
} from "service/report/types";
import report from "service/report";
import { useRequest } from "ahooks";
import { useEffect, useState } from "react";
import { FileDetail } from "./file";
import { FileInterface } from "service/file/types";

export const ReportOtherList = () => {
  const [form] = useAtom(reportDetailForm);
  const [fileDetail, setFileDetail] = useState<FileInterface>();

  const getReport = useRequest(report.get, { manual: true });

  useEffect(() => {
    if (form.reportParent) {
      getReport.run({
        month: form?.month,
        report_id: form.reportParent?.report_id,
        year: form?.year,
        isFirst: form?.isFirst,
      });
    }
  }, [form.reportParent]);

  return (
    <Card
      className="mt-6"
      title={
        <div className=" font-bold text-base text-scale-700">
          {form.reportParent?.name}
        </div>
      }
      extra={
        <Flex align="center" gap={12} className="my-[20px]">
          <Button size="large">Шинэчлэх</Button>
          <Button type="primary" size="large">
            Тайлан илгээх <SendOutlined rev={undefined} />
          </Button>
        </Flex>
      }
    >
      {getReport.data?.length === 0 && (
        <ReportDetailEmpty refresh={getReport.refresh} />
      )}
      {(getReport.data?.length || 0) > 0 && (
        <ITable<ReportHalfYearBaseInterface | ReportMonthBaseInterface>
          columns={[
            {
              title: "Хавсралт файл(PDF)",
              dataIndex: ["report_pdf", "original_name"],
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
              dataIndex: ["report_excel", "original_name"],
              key: "second",
              renderText: (value, record) =>
                (
                  <Button
                    type="text"
                    onClick={() => setFileDetail(record.report_excel)}
                  >
                    {" "}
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
              render: (_, record) => <Profile user={record.created_user} />,
            },
          ]}
          actionWidth={"auto"}
          dataSource={getReport.data || []}
          // UpdateComponent={Update}
          scroll={{
            x: "max-content",
          }}
        />
      )}

      <FileDetail
        open={!!fileDetail}
        detail={fileDetail}
        onCancel={() => setFileDetail(undefined)}
      />
    </Card>
  );
};
