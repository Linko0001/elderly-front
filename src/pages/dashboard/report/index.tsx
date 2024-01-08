import { useDebounceFn, useRequest } from "ahooks";
import { Tabs, Tooltip, notification, Card } from "antd";
import { FilterForm } from "components/filter";
import { IfCondition } from "components/index";
import { useState } from "react";
import { ProFormRadio } from "@ant-design/pro-form";
import { FilterReportButton, FilterTypeline } from "service/report/types";
import { calculateDeadlineDate } from "utils/index";
import SalaryInformation from "./A13";
import ReportOfCaregivers from "./A14";
import MovingInformation from "./A15";
import DieInformation from "./A16";

const ReportPage = () => {
  const [filter, setFilter] = useState<any>({
    page: 0,
    pageSize: 20,
  });

  const [tab, setTab] = useState<any>(FilterTypeline.A16);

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

  console.log(tab, "sdaaa");

  return (
    <div className="space-y-3">
      <FilterForm
        initialValues={{
          ...filter,
        }}
        onValuesChange={(curr) => {
          if (curr.full_date) {
            curr.deadline = undefined;
          }
          if (curr.deadline >= 0) {
            curr.full_date = calculateDeadlineDate(curr.deadline)?.map((el) =>
              el.format("YYYY/MM/DD")
            );
          }
          if (!curr.full_date) curr.full_date = undefined;
          // if (curr.search || !curr.search)
          //   debounceSet.run({ ...filter, ...curr });
          else setFilter({ ...filter, ...curr });
        }}
        customHeadFilters={
          <ProFormRadio.Group
            name={"typeline"}
            radioType="button"
            fieldProps={{
              size: "large",
              value: tab,
              onChange: (e) => {
                setTab(e.target.value);
              },
            }}
            options={buttons?.map((el) => ({
              ...el,
              onChange: (e) => {
                setTab(e);
              },
            }))}
            initialValue={FilterTypeline.A14}
          />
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
        whenTrue={<SalaryInformation />}
      />
      <IfCondition
        condition={tab === FilterTypeline.A14}
        whenTrue={<ReportOfCaregivers />}
      />
      <IfCondition
        condition={tab === FilterTypeline.A15}
        whenTrue={<MovingInformation />}
      />
      <IfCondition
        condition={tab === FilterTypeline.A16}
        whenTrue={<DieInformation />}
      />
    </div>
  );
};

export default ReportPage;
