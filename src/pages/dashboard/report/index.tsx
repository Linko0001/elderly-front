import { ProFormSelect } from "@ant-design/pro-form";
import { Button, Card, Flex } from "antd";
import React, { useState } from "react";
import { IoAddCircleOutline } from "react-icons/io5";
import HalfYear from "./component/halfyear";
import Monthly from "./component/monthly";
import dayjs from "dayjs";
import { CardSelect } from "components/card-select";
import { useAtom } from "jotai";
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
      <Card>
        <div className="flex justify-between items-center">
          <div>
            <div className="text-lg font-semibold text-scale-700">
              Худалдан авах ажиллагааны тайлан мэдээ
            </div>
            <div className="text-sm text-[#144E5A] font-semibold">
              Тухай бүр
            </div>
          </div>
          <Flex align="center" gap={24} wrap="wrap">
            <div>
              <div className="flex gap-1 items-center text-base ">
                <div className="text-base font-semibold ">Төлөв {` : `}</div>
                <div className="text-[#F79009] text-base font-semibold ">
                  Тайлан оруулах хугацаа болсон
                </div>
              </div>
              <div className=" text-right">
                <span className=" font-light">Сүүлд шинэчилсэн : </span>{" "}
                <b>{dayjs().format("YYYY-MM-DD")}</b>
              </div>
            </div>
            <Flex gap={12} align="center">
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
        </div>
      </Card>

      <Monthly />
      <div className="mt-5">
        <HalfYear />
      </div>
    </div>
  );
};

export default ReportDetail;
