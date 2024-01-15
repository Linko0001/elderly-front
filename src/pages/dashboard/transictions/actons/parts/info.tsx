import {
  ProFormDatePicker,
  ProFormDateTimePicker,
  ProFormItem,
  ProFormSelect,
  ProFormText,
  ProFormTextArea,
} from "@ant-design/pro-form";
import { Button, Space, Switch } from "antd";
import { SectionContainer, SectionField } from "components/index";
import { SectionInlineField } from "components/modal/section";
import { IProFormSelect } from "components/select";
import {
  FORM_ITEM_RULE,
  PRODUCT_CATEGORY_ARRAY,
  SERVICE_STATUS_ARRAY,
} from "config";
import { useState } from "react";
import { BiSearch } from "react-icons/bi";
import merchantService from "service/merchantService";
import { ServiceStatusType } from "service/merchantService/type";
import { ProductType } from "service/product/type";

export const Info = () => {
  //   const title =
  //     (type === ProductType.event && "Event") ||
  //     (type === ProductType.coupon && "Coupon") ||
  //     ProductType.product;
  return (
    <div>
      <SectionField
        label="Асруулагч"
        children={
          <ProFormText
            name={"text"}
            placeholder={"Хайх"}
            fieldProps={{
              size: "large",
              className: "text-sm flex",
              prefix: <BiSearch color="#66708066" size={20} />,
            }}
          />
        }
      />
      <SectionField
        label="Шилжилтийн төрөл"
        children={
          <ProFormSelect
            name={"category"}
            options={PRODUCT_CATEGORY_ARRAY.map((el) => ({ ...el }))}
            rules={FORM_ITEM_RULE()}
            placeholder={"Сонгоно уу."}
            // width={235}
          />
        }
      />
    </div>
  );
};
