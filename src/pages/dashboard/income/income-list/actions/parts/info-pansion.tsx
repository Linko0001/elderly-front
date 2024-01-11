import {
  ProFormDateTimePicker,
  ProFormItem,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from "@ant-design/pro-form";
import { Button, Space, Switch } from "antd";
import {
  SectionContainer,
  SectionField,
  UploadDraggerButton,
} from "components/index";
import { SectionInlineField } from "components/modal/section";
import { IProFormSelect } from "components/select";
import {
  FORM_ITEM_RULE,
  PRODUCT_CATEGORY_ARRAY,
  SERVICE_STATUS_ARRAY,
} from "config";
import { useState } from "react";
import merchantService from "service/merchantService";
import { ServiceStatusType } from "service/merchantService/type";
import { ProductType } from "service/product/type";

export const PansionInfo = () => {
  const [readonly, setReadonly] = useState(false);
  return (
    <div className="flex flex-col w-full">
      <SectionField
        label="Асруулагч"
        children={
          <ProFormSelect
            name={"category"}
            options={PRODUCT_CATEGORY_ARRAY.map((el) => ({ ...el }))}
            rules={FORM_ITEM_RULE()}
            width={400}
          />
        }
      />
      <SectionField
        label="Мөнгөн дүн"
        children={
          <ProFormText name={"firstname"} placeholder={"Цалин"} width={200} />
        }
      />
      <SectionField
        label="Хүлээлгэж өгсөн"
        children={
          <ProFormSelect
            name={"category"}
            options={PRODUCT_CATEGORY_ARRAY.map((el) => ({ ...el }))}
            rules={FORM_ITEM_RULE()}
          />
        }
      />
      <SectionInlineField
        label="Итгэмжлэл шаардлагатай эсэх"
        children={
          <Switch
            checked={readonly}
            onChange={setReadonly}
            // name={"ongoing-care"}
            // label="Байнгын асаргаа шаардлагатай эсэх"
            className="m-0 p-0"
          />
        }
      />
      {readonly && (
        <SectionContainer
          children={
            <UploadDraggerButton name={"bannerImages"} required={false} />
          }
        />
      )}
    </div>
  );
};
