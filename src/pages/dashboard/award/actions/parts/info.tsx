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
interface InfoProps {
  data: DataProps[];
}

interface DataProps {
  value: any;
  label: string;
}

export const Info = ({ data }: InfoProps) => {
  const [readonly, setReadonly] = useState(false);

  return (
    <>
      <ProFormSelect
        label="Ажилтан"
        name={"employee_id"}
        options={data?.map((el: any) => ({ ...el }))}
        rules={FORM_ITEM_RULE()}
        placeholder={"Сонгоно уу."}
        showSearch
      />
      <div className="h-px bg-[#EAECF0] mb-2"></div>

      <ProFormTextArea
        name="description"
        placeholder="Шагнал"
        label={"Шагнал"}
      />
      <ProFormDatePicker
        initialValue={dayjs().format("YYYY-MM-DD")}
        name={"date"}
        label={"Шагнуулсан огноо"}
        rules={FORM_ITEM_RULE()}
        placeholder={"Огноо сонгох"}
      />
      <ProFormSwitch
        name="is_attachment"
        label="Хавсралт"
        style={{
          display: "flex",
        }}
        fieldProps={{
          onChange: (checked) => {
            setReadonly(checked);
          },
        }}
      />
      {readonly && (
        <SectionContainer
          children={
            <UploadDraggerButton required={false} name={"attachmentImages"} />
          }
        />
      )}
    </>
  );
};
