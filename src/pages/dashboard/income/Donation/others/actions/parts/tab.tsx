import React from "react";
import { Tabs } from "antd";
import { ProFormRadio } from "@ant-design/pro-form";
import {
  FilterCrudButton,
  FilterCrudline,
} from "service/care-information/types";
import { FilterMoneyButton, FilterMoneyline } from "service/income/types";

type Props = {
  companyItems?: React.ReactNode;
  settingsItems?: React.ReactNode;
  tab?: string;
  setTab?: (value: string) => void;
};
export const Tab = ({ settingsItems, companyItems }: Props) => {
  const [tab, setTab] = React.useState<any>(FilterMoneyline.Money);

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

  return (
    <div className="flex flex-col items-center justify-center">
      <ProFormRadio.Group
        name={"moneyline"}
        radioType="button"
        fieldProps={{
          size: "large",
          value: tab,
          onChange: (e) => {
            setTab(e.target.value);
          },
        }}
        options={Moneybuttons?.map((el) => ({
          ...el,
          onChange: (e) => {
            setTab(e);
          },
        }))}
        initialValue={FilterMoneyline.Money}
      />
      {tab === "Money" ? (
        <div className="mb-14"> {companyItems}</div>
      ) : (
        <div className="mb-14"> {settingsItems}</div>
      )}
    </div>
  );
};
