import {
  ArrowLeftOutlined,
  DownloadOutlined,
  SendOutlined,
} from "@ant-design/icons";
import { Button, Card, Flex, Tag, notification } from "antd";
import { CardSelect } from "components/card-select";
import { RenderReportStatus } from "components/report-status";
import dayjs from "dayjs";
import { useAtom } from "jotai";
import { useNavigate } from "react-router-dom";
import file from "service/file";
import {
  REPORT_CODE,
  REPORT_PLAN_FREQUENCY,
  REPORT_STATUS,
} from "service/report/types";
import { PlanTypeRender } from "../component/plan-type-render";
import { reportDetailForm } from "../store";
import { IfCondition } from "components/condition";
import { useRequest } from "ahooks";
import reportDetail from "service/report-detail";

export const ReportDetailHeader = () => {
  const [form, setForm] = useAtom(reportDetailForm);
  const getReport = useRequest(reportDetail.getPlan, {
    manual: true,
    onSuccess: (data) => {
      setForm({ ...form, plan: data });
    },
  });
  const navigate = useNavigate();

  const send = useRequest(reportDetail.send, {
    manual: true,
    onSuccess: () => {
      getReport.run({
        ...form,
        report_plan_id: form.plan?.report_plan_id,
        is_first: form.isFirst,
        year: form.year,
        month: form.month,
      });
      notification.success({
        message: "Амжилттай",
        description: "Тайлан илгээгдлээ",
      });
    },
    onError: (err) => notification.error({ message: err.message }),
  });

  return (
    <Card bordered={false}>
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
            {form.plan?.report_plan?.name}
          </div>
        </Flex>
        <Flex
          align="center"
          gap={16}
          className=" justify-between w-full 2xl:justify-normal 2xl:w-fit"
        >
          <div className="flex items-center gap-2 text-sm">
            <span className="text-[#344054]   font-medium">Төлөв : </span>{" "}
            <span className="text-base   text-[#F79009] font-medium">
              <RenderReportStatus status={form.plan?.status} />
            </span>
          </div>
          <Flex align="center" gap={16}>
            <a
              href={file.fileToUrl(
                form.plan?.report_plan?.document?.physical_path || ""
              )}
              target="_blank"
            >
              <Button size="large" icon={<DownloadOutlined rev={undefined} />}>
                <span className="text-[#344054] font-semibold text-sm">
                  Маягт татах
                </span>
              </Button>
            </a>
            <Button
              type="primary"
              size="large"
              disabled={
                form.plan?.status !== REPORT_STATUS.SAVED &&
                form.plan?.status !== REPORT_STATUS.RETURNED
              }
              loading={send.loading}
              onClick={() =>
                send.run({
                  ...form,
                  report_plan_id: form.plan?.report_plan_id,
                  is_first: form.isFirst,
                })
              }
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
        <div className="text-sm">
          <span className="text-gray-500">Мэдээллийн төрөл: </span>
          <PlanTypeRender report={form.plan?.report_plan} />
        </div>
        <div className="text-sm">
          <span className="text-gray-500">Давтамж: </span>
          <span className=" font-medium text-gray-900 ">
            {form.plan?.report_plan?.frequency === REPORT_PLAN_FREQUENCY.MONTHLY
              ? "Сар"
              : "Хагас жил"}
          </span>
        </div>
        <div className="text-sm flex items-center gap-2">
          <span className="text-gray-500">Мэдээлэл оруулах хугацаа: </span>
          <div className="flex item-center gap-2 ">
            <IfCondition
              condition={
                form.isFirst !== undefined &&
                (form.code === REPORT_CODE.UNITED || !form.code)
              }
              whenTrue={
                <>
                  <Tag className="h-fit" bordered={false}>
                    {form.plan?.report_plan?.half_year_month_start} сарын{" "}
                    {form.plan?.report_plan?.half_year_month_start_day}
                  </Tag>
                  <div>-</div>
                  <Tag className="h-fit" bordered={false}>
                    {form.plan?.report_plan?.half_year_month_start_deadline}{" "}
                    сарын{" "}
                    {form.plan?.report_plan?.half_year_month_start_day_deadline}
                  </Tag>
                </>
              }
            />
            <IfCondition
              condition={
                form.isFirst === undefined &&
                (form.code === REPORT_CODE.UNITED || !form.code)
              }
              whenTrue={
                <>
                  <Tag className="h-fit" bordered={false}>
                    {form.plan?.report_plan?.half_year_month_end} сарын{" "}
                    {form.plan?.report_plan?.half_year_month_end_day}
                  </Tag>
                  <div>-</div>
                  <Tag className="h-fit" bordered={false}>
                    {form.plan?.report_plan?.half_year_month_end_deadline} сарын{" "}
                    {form.plan?.report_plan?.half_year_month_end_day_deadline}
                  </Tag>
                </>
              }
            />
            <IfCondition
              condition={
                form.plan?.report_plan?.frequency ===
                REPORT_PLAN_FREQUENCY.MONTHLY
              }
              whenTrue={
                <Tag bordered={false}>
                  Сар бүрийн {form.plan?.report_plan?.monthly_day_start} -{" "}
                  {form.plan?.report_plan?.monthly_day_end} хооронд
                </Tag>
              }
            />
          </div>
        </div>
      </Flex>
    </Card>
  );
};
