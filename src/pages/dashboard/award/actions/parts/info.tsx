import {
  ProFormDatePicker,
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
        label={"Шагнал"}
        children={
          <>
            <ProFormTextArea
              name="award_name"
              placeholder="Шагнал"
              //   fieldProps={inputTextAreaProps}
            />
          </>
        }
      />
      <SectionField
        label={"Шагнуулсан огноо"}
        children={
          <>
            <ProFormDatePicker
              name={"start_date"}
              rules={FORM_ITEM_RULE()}
              placeholder={"Огноо сонгох"}
            />
          </>
        }
      />
      <SectionInlineField
        label="Хавсралт"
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
    </>
  );
};
