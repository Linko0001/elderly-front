import {
  ArrowLeftOutlined,
  DownloadOutlined,
  SendOutlined,
} from "@ant-design/icons";
import { Button, Card, Flex } from "antd";
import { CardSelect } from "components/card-select";
import dayjs from "dayjs";
import { useAtom } from "jotai";
import { useNavigate } from "react-router-dom";
import { reportDetailForm } from "../store";
import { RenderReportStatus } from "components/report-status";
import { PlanTypeRender } from "../component/plan-type-render";
import { REPORT_STATUS } from "service/report/types";
import { useRequest } from "ahooks";
import report from "service/report";
import file from "service/file";
import { useEffect } from "react";

export const ReportDetailHeader = () => {
  const [form, setForm] = useAtom(reportDetailForm);
  const getDocument = useRequest(report.getDocument, { manual: true });

  console.log(form);

  useEffect(() => {
    if (form.reportParent?.report_id)
      getDocument.run(form.reportParent?.report_id || 0);
  }, [form.reportParent]);

  const navigate = useNavigate();

  return (
    <Card>
      <Flex align="center" justify="space-between" wrap="wrap" gap={12}>
        <Flex
          align="center"
          gap={16}
          className=" justify-between w-full 2xl:justify-normal 2xl:w-fit"
        >
          <Button
            onClick={() => navigate("/dashboard/report")}
            size="large"
            className="flex items-center font-semibold"
            icon={<ArrowLeftOutlined rev={undefined} />}
          >
            Буцах
          </Button>
          <div className="font-semibold  text-base  text-gray-700">
            {form.reportParent?.name}
          </div>
        </Flex>
        <Flex
          align="center"
          gap={16}
          className=" justify-between w-full 2xl:justify-normal 2xl:w-fit"
        >
          <div className="flex items-center gap-2 ">
            <span className="text-[#344054] text-base  font-medium">
              Төлөв :{" "}
            </span>{" "}
            <span className="text-base   text-[#F79009] font-medium">
              <RenderReportStatus status={form.reportMonth?.status} />
            </span>
          </div>
          <Flex align="center" gap={16}>
            <a
              href={file.fileToUrl(
                getDocument.data?.document?.physical_path || ""
              )}
            >
              <Button size="large" icon={<DownloadOutlined rev={undefined} />}>
                <span className="text-[#344054] font-semibold text-sm">
                  Маяг татах
                </span>
              </Button>
            </a>
            <Button
              type="primary"
              size="large"
              disabled={form.reportMonth?.status !== REPORT_STATUS.AVAILABLE}
            >
              <span>Тайлан илгээх</span>
              <SendOutlined rev={undefined} />
            </Button>
          </Flex>
        </Flex>
      </Flex>
      <Flex align="center" className="mt-5 gap-4" wrap="wrap">
        <CardSelect
          label={"Он"}
          options={Array.from({ length: dayjs().year() - 1999 }, (_, i) => ({
            label: `${dayjs().year() - i}`,
            value: dayjs().year() - i,
          }))}
          value={form.year}
          onChange={(value) => setForm({ ...form, year: value })}
        />
        <CardSelect
          label={"Тайлант хугацаа"}
          options={[
            { label: "Хагас жил", value: 1 },
            { label: "Бүтэн жил", value: 2 },
          ]}
          onChange={(value) => setForm({ ...form, period: value })}
          value={form.period}
        />
        <div className="text-base">
          <span className="text-gray-500">Мэдээллийн төрөл: </span>
          <PlanTypeRender report={form.reportParent} />
        </div>
        <div className="text-base">
          <span className="text-gray-500">Давтамж: </span>
          <span className=" font-medium text-gray-900 ">Тайлан</span>
        </div>
        <div className="text-base">
          <span className="text-gray-500">Мэдээлэл оруулах хугацаа: </span>
          <span className=" font-medium text-gray-900 ">
            {dayjs().format("YYYY/MM/DD")}
          </span>
        </div>
      </Flex>
    </Card>
  );
};
