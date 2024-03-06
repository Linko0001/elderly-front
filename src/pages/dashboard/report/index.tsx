import { FilterForm } from "components/filter";
import { IfCondition } from "components/index";
import { useState } from "react";
import { ProFormRadio } from "@ant-design/pro-form";
import { FilterReportButton, FilterTypeline } from "service/report/types";
import SalaryInformation from "./A13";
import ReportOfCaregivers from "./A14";
import MovingInformation from "./A15";
import DieInformation from "./A16";
import { useAtom } from "jotai";
import { atomWorkersForm } from "../../../utils/store";
import { Button, Cascader, Dropdown } from "antd";

interface Option {
  value: string;
  label: string;
  children?: Option[];
}
const ReportPage = () => {
  const [form, setForm] = useAtom(atomWorkersForm);
  const [tab, setTab] = useState<any>(FilterTypeline.A14);
  const buttons: FilterReportButton[] = [
    {
      value: FilterTypeline.A13,
      label: "Б-AС-1.3",
    },
    {
      value: FilterTypeline.A14,
      label: "Б-AС-1.4",
    },
    {
      value: FilterTypeline.A15,
      label: "Б-AС-1.5",
    },
    {
      value: FilterTypeline.A16,
      label: "Б-AС-1.6",
    },
  ];

  const options: Option[] = [
    {
      value: "zhejiang",
      label: "Zhejiang",
      children: [
        {
          value: "hangzhou",
          label: "Hanzhou",
          children: [
            {
              value: "xihu",
              label: "West Lake",
            },
          ],
        },
      ],
    },
    {
      value: "jiangsu",
      label: "Jiangsu",
      children: [
        {
          value: "nanjing",
          label: "Nanjing",
          children: [
            {
              value: "zhonghuamen",
              label: "Zhong Hua Men",
            },
          ],
        },
      ],
    },
  ];
  const onChange = (value: any[]) => {
    console.log(value);
  };
  return (
    <div className="space-y-3">
      <FilterForm
        initialValues={{
          ...form,
        }}
        hideFilters
        setselecteddate={setForm}
        customHeadFilters={
          <Cascader options={options} onChange={onChange} changeOnSelect />
        }
        customState={
          <div className="flex flex-col p-4 ">
            <div className="text-base font-semibold">
              Төлөв : <span className="text-green-600">Илгээсэн</span>
            </div>
            {/* <!-- <div className="text-base font-semibold mb-2">
                Төлөв : <span className="text-red-600">Илгээгүй</span>
            </div> --> */}
            <div className="flex items-center">
              <div className="flex-grow"></div>
              <div className="text-right text-[#344054] text-xs">
                12/12/2023
              </div>
            </div>
          </div>
        }
      />

      <IfCondition
        condition={tab === FilterTypeline.A13}
        whenTrue={<SalaryInformation form={form} setForm={setForm} />}
      />
      <IfCondition
        condition={tab === FilterTypeline.A14}
        whenTrue={<ReportOfCaregivers form={form} setForm={setForm} />}
      />
      <IfCondition
        condition={tab === FilterTypeline.A15}
        whenTrue={<MovingInformation form={form} setForm={setForm} />}
      />
      <IfCondition
        condition={tab === FilterTypeline.A16}
        whenTrue={<DieInformation form={form} setForm={setForm} />}
      />
    </div>
  );
};

export default ReportPage;
