import {
  ProFormDatePicker,
  ProFormRadio,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from "@ant-design/pro-form";
import { Card, Switch } from "antd";
import {
  SectionContainer,
  SectionField,
  UploadButton,
  UploadDraggerButton,
} from "components/index";
import { SectionInlineField } from "components/modal/section";
import { FORM_ITEM_RULE, PRODUCT_CATEGORY_ARRAY } from "config";
import React, { useState } from "react";
import { FilterMoneyButton, FilterMoneyline } from "service/income/types";
import { AddOther } from "./add-other";

export const Info = () => {
  const [readonly, setReadonly] = useState(false);
  const [tab, setTab] = useState<any>(FilterMoneyline.Money);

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
    <>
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
      </div>
      <SectionField
        label="Хандивлагчийн нэр"
        children={<ProFormText name={"donor_name"} placeholder={"Нэр"} />}
      />
      <SectionField
        label="Утасны дугаар"
        children={
          <ProFormText name={"firstname"} placeholder={"Утасны дугаар"} />
        }
      />
      <SectionField
        label={"Огноо"}
        children={
          <>
            <ProFormDatePicker
              initialValue={dayjs().format("YYYY-MM-DD")}
              name={"start_date"}
              rules={FORM_ITEM_RULE()}
              placeholder={"Огноо сонгох"}
            />
          </>
        }
      />
      {tab === "Money" && (
        <SectionField
          label="Хандивлсан мөнгөн дүн"
          children={
            <ProFormText
              name={"giving_all_money"}
              placeholder={"Мөнгөн дүн"}
              fieldProps={{
                addonAfter: "₮",
              }}
            />
          }
        />
      )}
      {tab === "Other" && <AddOther />}
      <SectionField
        label={"Тайлбар"}
        children={
          <>
            <ProFormTextArea
              name="explan"
              placeholder="Дэлгэрэнгүй тайлбар"
              //   fieldProps={inputTextAreaProps}
            />
          </>
        }
      />
    </>
  );
};
