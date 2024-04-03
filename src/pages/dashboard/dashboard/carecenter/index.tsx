import ProFormDatePickerYear from "@ant-design/pro-form/es/components/DatePicker/YearPicker";
import { Flex } from "antd";
import { CareGiver } from "./caregiver";
import { Customer } from "./customer";
import { Donation } from "./donation";
import { ExpenseGraphic } from "./expense";

import { CustomDashboardCard } from "components/card";
import dayjs from "dayjs";
import { CustomerList } from "./customer-list";
import Movement from "./movement";
import { SpecialCustomer } from "./special-customer";
import { ThirtyPercentGraphic } from "./thirty-percent-expense";

type Props = {
  data?: any;
  loading?: boolean;
  setFilter: (body?: any) => void;
  filter: any;
};

export const CareCenterGraphic = ({
  data,
  loading,
  setFilter,
  filter,
}: Props) => {
  return (
    <CustomDashboardCard
      title="Асрамжийн газрын график үзүүлэлт"
      rightTop={
        <Flex gap={24}>
          <ProFormDatePickerYear
            fieldProps={{
              value: dayjs().set("year", filter.year),
              onChange: (value) => {
                setFilter({ ...filter, year: dayjs(value).year() });
              },
            }}
          />
        </Flex>
      }
    >
      <div className="grid 2xl:grid-cols-2  gap-6">
        {/* Expense */}
        <ExpenseGraphic data={data} loading={loading} />
        {/* Customer  & Age  & Donation */}
        <div className="space-y-6">
          <div className="grid  md:grid-cols-2 gap-6">
            <Customer data={data} loading={loading} />
            <Donation data={data} loading={loading} />
          </div>
          <CareGiver
            data={data?.care_center.eldely.age_and_gender}
            loading={loading}
          />
        </div>
      </div>

      {/* Disability Special */}
      <SpecialCustomer data={data?.care_center} loading={loading} />

      {/* Expense Graphic & Movement & Carecenter List */}
      <div className="grid grid-cols-1 2xl:grid-cols-2 gap-6 mt-6">
        <ThirtyPercentGraphic data={data} loading={loading} />
        <div className=" flex flex-col justify-between gap-6">
          <Movement data={data?.care_center.movements} />
          <CustomerList data={data?.care_center.list} loading={loading} />
        </div>
      </div>
    </CustomDashboardCard>
  );
};
