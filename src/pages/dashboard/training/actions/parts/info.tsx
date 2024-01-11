import {
  ProFormDatePicker,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from "@ant-design/pro-form";
import { Switch } from "antd";
import {
  SectionContainer,
  SectionField,
  UploadButton,
  UploadDraggerButton,
} from "components/index";
import { SectionInlineField } from "components/modal/section";
import { FORM_ITEM_RULE, PRODUCT_CATEGORY_ARRAY } from "config";
import { useState } from "react";

export const Info = () => {
  const [readonly, setReadonly] = useState(false);

  return (
    <>
      <SectionField
        label="Ажилтан"
        children={
          <ProFormSelect
            name={"employ_name"}
            options={PRODUCT_CATEGORY_ARRAY.map((el) => ({ ...el }))}
            rules={FORM_ITEM_RULE()}
            placeholder={"Сонгоно уу."}
          />
        }
      />
      <div className="h-px bg-[#EAECF0] mb-2"></div>
      <SectionField
        label={"Сургалтын нэр"}
        children={
          <>
            <ProFormTextArea
              name="training_name"
              placeholder="Сургалтын нэр"
              //   fieldProps={inputTextAreaProps}
            />
          </>
        }
      />
      <div className="flex flex-row gap-2 mt-3">
        <SectionField
          label={"Сургалт эхэлсэн огноо"}
          children={
            <>
              <ProFormDatePicker
                name={"start_date"}
                rules={FORM_ITEM_RULE()}
                width={230}
                placeholder={"Огноо сонгох"}
              />
            </>
          }
        />
        <SectionField
          label="Үргэлжилсэн хугацаа"
          children={
            <ProFormText
              name={"бday"}
              placeholder={"Хоног оруулна уу."}
              //   width={250}
            />
          }
        />
      </div>
      <SectionInlineField
        label="Сертификат"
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
      <SectionContainer
        children={
          <UploadDraggerButton
            name={"bannerImages"}
            required={false}
            readonly={!readonly}
          />
        }
      />
    </>
  );
};
