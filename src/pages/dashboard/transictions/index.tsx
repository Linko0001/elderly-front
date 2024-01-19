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
import {
  FilterTransictionsButton,
  FilterTransictionsline,
} from "service/transictions/types";
import OwnRequest from "./own-request";
import Moving from "./moving";
import Force from "./force";
// import MoneyPage from "./Donation/money";
// import OtherPage from "./Donation/others";
// import IncomeListPage from "./income-list";
// import SalaryInformation from "./A13";
// import ReportOfCaregivers from "./A14";
// import MovingInformation from "./A15";
// import DieInformation from "./A16";

const TransictionsPage = () => {
  const [filter, setFilter] = useState<any>({
    page: 0,
    pageSize: 20,
  });

  const [tab, setTab] = useState<any>(FilterTransictionsline.OwnRequest);

  const Incomebuttons: FilterTransictionsButton[] = [
    {
      value: FilterTransictionsline.OwnRequest,
      label: "Өөрийн хүсэлтээр гарсан",
    },
    {
      value: FilterTransictionsline.Moving,
      label: "Асрамжийн газар хооронд шилжсэн",
    },
    {
      value: FilterTransictionsline.Force,
      label: "Албадан гаргасан",
    },
    {
      value: FilterTransictionsline.Died,
      label: "Нас барсан",
    },
  ];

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
            initialValue={FilterTransictionsline.OwnRequest}
          />
        }
      />

      <IfCondition
        condition={tab === FilterTransictionsline.OwnRequest}
        whenTrue={<OwnRequest />}
      />
      <IfCondition
        condition={tab === FilterTransictionsline.Moving}
        whenTrue={<Moving />}
      />
      <IfCondition
        condition={tab === FilterTransictionsline.Force}
        whenTrue={<Force />}
      />
      {/* <IfCondition
        condition={tab === FilterTypeline.A16}
        whenTrue={<DieInformation />}
      /> */}
    </div>
  );
};

export default TransictionsPage;
