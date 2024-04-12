import ProFormDatePickerYear from "@ant-design/pro-form/es/components/DatePicker/YearPicker";
import { Flex } from "antd";
import { CareGiver } from "./caregiver";

import { CustomDashboardCard } from "components/card";
import dayjs from "dayjs";
import { useAtom } from "jotai";
import { dashboardStore } from "../store";
import { Customer } from "./customer";
import Movement from "./movement";
import { SpecialCustomer } from "./special-customer";

type Props = {
  data?: any;
  loading?: boolean;
};

export const CareCenterGraphic = ({ data, loading }: Props) => {
  const [store, setStore] = useAtom(dashboardStore);
  return (
    <CustomDashboardCard
      title="Асрамжийн газрын график үзүүлэлт"
      rightTop={
        <Flex gap={24}>
          <ProFormDatePickerYear
            fieldProps={{
              value: dayjs().set("year", store.year),
              onChange: (value) => {
                setStore({ ...store, year: dayjs(value).year() });
              },
            }}
          />
        </Flex>
      }
      bodyClassName="space-y-6"
    >
      <div className="gap-6 grid grid-cols-1 2xl:grid-cols-5">
        {/* Customer  & Age  & Donation */}
        <div className=" col-span-1 2xl:col-span-3 ">
          <Customer />
        </div>

        <div className=" col-span-2 h-full">
          <div className="grid grid-cols-2 2xl:grid-cols-5 gap-6 h-full">
            {/* Disability Special */}
            <div className=" col-span-1 2xl:col-span-3">
              <SpecialCustomer data={data?.care_center} loading={loading} />
            </div>

            {/* CareGiver */}
            <div className="col-span-1 2xl:col-span-2">
              <CareGiver
                data={data?.care_center.eldely.age_and_gender}
                loading={loading}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Expense Graphic & Movement & Carecenter List */}
      <Movement data={data?.care_center.movements} />
    </CustomDashboardCard>
  );
};
