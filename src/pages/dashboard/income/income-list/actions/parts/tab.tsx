import React from "react";
import { ProFormRadio } from "@ant-design/pro-form";
import {
  FilterServicingButton,
  FilterServecingline,
} from "service/care-information/types";

type Props = {
  companyItems?: React.ReactNode;
  settingsItems?: React.ReactNode;
  tab?: string;
  setTab?: (value: string) => void;
};
export const Tab = ({ settingsItems, companyItems }: Props) => {
  const [tab, setTab] = React.useState<any>(FilterServecingline.Serving);

  const Moneybuttons: FilterServicingButton[] = [
    {
      value: FilterServecingline.Serving,
      label: "Тэтгэврийн 30%",
    },
    {
      value: FilterServecingline.Waiting,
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
        initialValue={FilterServecingline.Waiting}
      />
      {tab === "pension" ? (
        <div className="mb-5"> {companyItems}</div>
      ) : (
        <div className="mb-5"> {settingsItems}</div>
      )}
    </div>
  );
};
