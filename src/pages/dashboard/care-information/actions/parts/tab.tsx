import React from "react";
import { Tabs } from "antd";
import { ProFormRadio } from "@ant-design/pro-form";
import {
  FilterCrudButton,
  FilterCrudline,
} from "service/care-information/types";

type Props = {
  companyItems?: React.ReactNode;
  settingsItems?: React.ReactNode;
  tab?: string;
  setTab?: (value: string) => void;
};
export const Tab = ({ settingsItems, companyItems }: Props) => {
  const [tab, setTab] = React.useState<any>(FilterCrudline.Pension);
  const Moneybuttons: FilterCrudButton[] = [
    {
      value: FilterCrudline.Pension,
      label: "Тэтгэврийн 30%",
    },
    {
      value: FilterCrudline.Paid,
      label: "Төлбөртэй үйлчилгээ",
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
        initialValue={FilterCrudline.Pension}
      />
      {tab === "pension" ? (
        <div className="mb-14"> {companyItems}</div>
      ) : (
        <div className="mb-14"> {settingsItems}</div>
      )}
    </div>
    // <Tabs
    //   activeKey={tab}
    //   onChange={(value) => setTab?.(value)}
    //   items={[
    //     {
    //       key: "company",
    //       label: "Company info",
    //       children: (
    //         <div>
    //           <div className="mb-14" />
    //           {companyItems}
    //         </div>
    //       ),
    //     },
    //     {
    //       key: "settings",
    //       label: " Settings",
    //       children: (
    //         <div>
    //           <div className="mb-14" />
    //           {settingsItems}
    //         </div>
    //       ),
    //     },
    //   ]}
    // />
  );
};
