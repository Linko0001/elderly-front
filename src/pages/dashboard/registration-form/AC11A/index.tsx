import { Card } from "antd";
import React, { useRef } from "react";
import ProForm, {
  ProFormDatePicker,
  ProFormDateTimePicker,
  ProFormInstance,
  ProFormItem,
  ProFormSelect,
  ProFormText,
  ProFormTextArea,
} from "@ant-design/pro-form";
import { Button, Space } from "antd";
import { SectionContainer, SectionField } from "components/index";
import { IProFormSelect } from "components/select";
import {
  FORM_ITEM_RULE,
  PRODUCT_CATEGORY_ARRAY,
  SERVICE_STATUS_ARRAY,
} from "config";
import merchantService from "service/merchantService";
import { ServiceStatusType } from "service/merchantService/type";
import { ProductType } from "service/product/type";

const AddressOfEnterprise: React.FC = () => {
  const formRef = useRef<ProFormInstance>();

  console.log("hello", formRef.current?.getFieldsValue());
  console.log("sdaaaaaa ");

  return (
    <Card title={"Аж ахуйн нэгж, байгууллагын хаяг"}>
      <ProForm
        formRef={formRef}
        initialValues={{
          firstName: "Test",
        }}
        onFinish={(formData) => {
          console.log("e", formData);
        }}
        // submitter={}
      >
        <SectionField
          label="Регистрийн дугаар"
          children={
            <ProFormText name={"description"} placeholder={"Регистр"} />
          }
        />
        <div className="flex flex-row gap-2">
          <SectionField
            label="Аймаг / Нийслэл"
            children={
              <ProFormSelect
                name={"category"}
                options={PRODUCT_CATEGORY_ARRAY.map((el) => ({ ...el }))}
                rules={FORM_ITEM_RULE()}
                width={270}
              />
            }
          />
          <SectionField
            label="Сум / Дүүрэг"
            children={
              <ProFormSelect
                name={"category"}
                options={PRODUCT_CATEGORY_ARRAY.map((el) => ({ ...el }))}
                rules={FORM_ITEM_RULE()}
                width={270}
              />
            }
          />
        </div>
        <div className="flex flex-row gap-2">
          <SectionField
            label="Баг / Хороо"
            children={
              <ProFormSelect
                name={"category"}
                options={PRODUCT_CATEGORY_ARRAY.map((el) => ({ ...el }))}
                rules={FORM_ITEM_RULE()}
                width={270}
              />
            }
          />
          <SectionField
            label="Гудамж / Хороололг"
            children={
              <ProFormSelect
                name={"category"}
                options={PRODUCT_CATEGORY_ARRAY.map((el) => ({ ...el }))}
                rules={FORM_ITEM_RULE()}
                width={270}
              />
            }
          />
        </div>
        <div className="flex flex-row gap-2">
          <SectionField
            label="Байшин / Байр"
            children={
              <ProFormSelect
                name={"category"}
                options={PRODUCT_CATEGORY_ARRAY.map((el) => ({ ...el }))}
                rules={FORM_ITEM_RULE()}
                width={270}
              />
            }
          />
          <SectionField
            label="Хашаа / Хаалганы  дугаар"
            children={
              <ProFormSelect
                name={"category"}
                options={PRODUCT_CATEGORY_ARRAY.map((el) => ({ ...el }))}
                rules={FORM_ITEM_RULE()}
                width={270}
              />
            }
          />
        </div>
        <div className="flex flex-row gap-2">
          <SectionField
            label="Утас"
            children={
              <ProFormText
                name={"firstname"}
                placeholder={"Утас"}
                fieldProps={{
                  addonBefore: "+976",
                }}
                width={270}
              />
            }
          />
          <SectionField
            label="Факс"
            children={
              <ProFormText
                name={"firstname"}
                placeholder={"Факс"}
                fieldProps={{
                  addonBefore: "+976",
                }}
                width={270}
              />
            }
          />
        </div>
        <SectionField
          label="Цахим шуудан"
          children={
            <ProFormText
              name={"firstname"}
              placeholder={"sample@example.domain"}
            />
          }
        />
      </ProForm>
    </Card>
  );
};

export default AddressOfEnterprise;
