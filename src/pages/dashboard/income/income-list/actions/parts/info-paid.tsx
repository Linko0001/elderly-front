import {
  ProFormDateTimePicker,
  ProFormItem,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from "@ant-design/pro-form";
import { Button, Space } from "antd";
import { SectionContainer, SectionField } from "components/index";
import { SectionInlineField } from "components/modal/section";
import { IProFormSelect } from "components/select";
import {
  FORM_ITEM_RULE,
  PRODUCT_CATEGORY_ARRAY,
  SERVICE_STATUS_ARRAY,
} from "config";
import merchantService from "service/merchantService";
import { ServiceStatusType } from "service/merchantService/type";
import { ProductType } from "service/product/type";

export const PaidInfo = () => {
  return (
    <div>
      <SectionField
        label="Асруулагч"
        children={
          <ProFormSelect
            name={"category"}
            options={PRODUCT_CATEGORY_ARRAY.map((el) => ({ ...el }))}
            rules={FORM_ITEM_RULE()}
            // width={400}
          />
        }
      />
      <div className="flex flex-row gap-2">
        <SectionField
          label="Ор хоногийн төлбөр"
          children={
            <ProFormText
              name={"lastname"}
              placeholder={""}
              fieldProps={{
                addonAfter: "₮",
              }}
            />
          }
        />
        <SectionField
          label="Хэвтэх хоног"
          children={
            <ProFormText
              name={"lastname"}
              placeholder={""}
              fieldProps={{
                addonAfter: "хоног",
              }}
            />
          }
        />
      </div>
      <div className="flex flex-row gap-2">
        <SectionField
          label="Төлвөл зохих"
          children={
            <ProFormText
              name={"lastname"}
              placeholder={""}
              fieldProps={{
                addonAfter: "₮",
              }}
            />
          }
        />
        <SectionField
          label="Төлсөн"
          children={
            <ProFormText
              name={"lastname"}
              placeholder={""}
              fieldProps={{
                addonAfter: "₮",
              }}
            />
          }
        />
      </div>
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
    </div>
  );
};
