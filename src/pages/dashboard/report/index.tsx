import { Button, Flex } from "antd";
import { PageCard } from "components/card";
import { CardSelect } from "components/card-select";
import dayjs from "dayjs";
import { useAtom } from "jotai";
import React from "react";
import { IoAddCircleOutline } from "react-icons/io5";
import HalfYear from "./component/halfyear";
import Monthly from "./component/monthly";
import { reportForm } from "./store";

const ReportDetail: React.FC = () => {
  const [form, setForm] = useAtom(reportForm);
  return (
    <div className="mt-4 space-y-5">
      <CardSelect
        label={"Тайлан он"}
        onChange={(e) => setForm({ ...form, year: e })}
        value={form.year}
        options={Array.from({ length: dayjs().year() - 1999 }, (_, i) => ({
          label: `${dayjs().year() - i}`,
          value: dayjs().year() - i,
        }))}
      />
      <PageCard>
        <Flex justify="space-between" align="center" wrap="wrap" gap={24}>
          <div className="space-y-2">
            <div className="text-base font-semibold text-scale-700">
              Худалдан авах ажиллагааны тайлан мэдээ
            </div>
            <div className="text-xs text-[#144E5A] font-semibold">
              Тухай бүр
            </div>
          </div>
          <Flex align="center" gap={24} wrap="wrap">
            <div>
              <Flex gap={4} align="center" className="text-sm" wrap="wrap">
                <div className="text-sm font-semibold ">Төлөв {` : `}</div>
                <div className="text-[#F79009] text-sm font-semibold ">
                  Тайлан оруулах хугацаа болсон
                </div>
              </Flex>
              <div className="xl:text-right">
                <span className=" font-light">Сүүлд шинэчилсэн : </span>{" "}
                <b>{dayjs().format("YYYY-MM-DD")}</b>
              </div>
            </div>
            <Flex gap={12} align="center" wrap="wrap">
              <Button size="large" className="flex items-center font-semibold">
                Харах
              </Button>
              <Button
                className="flex items-center font-semibold"
                type="primary"
                size="large"
                icon={<IoAddCircleOutline size={20} />}
              >
                Мэдээ нэмэх
              </Button>
            </Flex>
          </Flex>
        </Flex>
      </PageCard>

      <Monthly />
      <div className="mt-5">
        <HalfYear />
      </div>
    </div>
  );
};

export default ReportDetail;
