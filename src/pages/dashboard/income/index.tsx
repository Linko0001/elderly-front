import { useDebounceFn, useRequest } from "ahooks";
import { Tabs, Tooltip, notification, Card } from "antd";
import { FilterForm } from "components/filter";
import { IfCondition } from "components/index";
import { useState } from "react";
import { ProFormRadio } from "@ant-design/pro-form";
import { calculateDeadlineDate } from "utils/index";
import {
  FilterIncomeButton,
  FilterIncomeline,
  FilterMoneyButton,
  FilterMoneyline,
} from "service/income/types";
import MoneyPage from "./Donation/money";
import OtherPage from "./Donation/others";
import IncomeListPage from "./income-list";
// import SalaryInformation from "./A13";
// import ReportOfCaregivers from "./A14";
// import MovingInformation from "./A15";
// import DieInformation from "./A16";

const IncomePage = () => {
  const [filter, setFilter] = useState<any>({
    page: 0,
    pageSize: 20,
  });

  const [tab, setTab] = useState<any>(FilterIncomeline.Donation);
  const [MoneyTab, setMoneyTab] = useState<any>(FilterMoneyline.Money);

  const Incomebuttons: FilterIncomeButton[] = [
    {
      value: FilterIncomeline.Donation,
      label: "Хандив",
    },
    {
      value: FilterIncomeline.Income,
      label: "Орлого",
    },
  ];

  const Moneybuttons: FilterMoneyButton[] = [
    {
      value: FilterMoneyline.Money,
      label: "Бэлэн мөнгө",
    },
    {
      value: FilterMoneyline.Other,
      label: "Бусад",
    },
  ];

  console.log(tab, "sdaaa");
  console.log(MoneyTab, "sdaaa1");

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
        customIncomeFilters={
          <ProFormRadio.Group
            name={"incomeline"}
            radioType="button"
            fieldProps={{
              size: "large",
              value: tab,
              onChange: (e) => {
                setTab(e.target.value);
              },
            }}
            options={Incomebuttons?.map((el) => ({
              ...el,
              onChange: (e) => {
                setTab(e);
              },
            }))}
            initialValue={FilterIncomeline.Donation}
          />
        }
        customMoneyFilters={
          tab === "Donation" ? (
            <ProFormRadio.Group
              name={"moneyline"}
              radioType="button"
              fieldProps={{
                size: "large",
                value: MoneyTab,
                onChange: (e) => {
                  setMoneyTab(e.target.value);
                },
              }}
              options={Moneybuttons?.map((el) => ({
                ...el,
                onChange: (e) => {
                  setMoneyTab(e);
                },
              }))}
              initialValue={FilterMoneyline.Money}
            />
          ) : undefined
        }
      />

      <IfCondition
        condition={
          tab === FilterIncomeline.Donation &&
          MoneyTab === FilterMoneyline.Money
        }
        whenTrue={<MoneyPage />}
      />
      <IfCondition
        condition={
          tab === FilterIncomeline.Donation &&
          MoneyTab === FilterMoneyline.Other
        }
        whenTrue={<OtherPage />}
      />
      <IfCondition
        condition={tab === FilterIncomeline.Income}
        whenTrue={<IncomeListPage />}
      />
      {/* <IfCondition
        condition={tab === FilterTypeline.A16}
        whenTrue={<DieInformation />}
      /> */}
    </div>
  );
};

export default IncomePage;
