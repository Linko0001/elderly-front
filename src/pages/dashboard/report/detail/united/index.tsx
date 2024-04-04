import { SendOutlined } from "@ant-design/icons";
import { Button, Card, Flex } from "antd";
import { ITable } from "components/table";
import dayjs from "dayjs";
import { useAtom } from "jotai";
import { useEffect } from "react";
import {
  ReportHalfYearBaseInterface,
  ReportMonthBaseInterface,
} from "service/report/types";
import { reportDetailForm } from "../../store";
import { ReportDetailEmpty } from "../empty";
import { Create } from "./create";

export const UnitedList = () => {
  const [form] = useAtom(reportDetailForm);

  const data = [];
  useEffect(() => {
    if (form.reportParent) {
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
      {/* {getReport.data?.length === 0 && (
        <ReportDetailEmpty refresh={getReport.refresh} />
      )}
      {(getReport.data?.length || 0) > 0 && ( */}
      {data.length === 0 && (
        <ReportDetailEmpty
          create={Create}
          refresh={() => {}}
          createText="Үүсгэх"
        />
      )}
      {data.length > 0 && (
        <ITable<ReportHalfYearBaseInterface | ReportMonthBaseInterface>
          columns={[]}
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
          scroll={{
            x: "max-content",
          }}
        />
      )}
    </Card>
  );
};
