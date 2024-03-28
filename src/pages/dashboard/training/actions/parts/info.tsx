import {
  ProFormDatePicker,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from "@ant-design/pro-form";
import { Col, Row } from "antd";
import { SectionContainer, UploadDraggerButton } from "components/index";
import { FORM_ITEM_RULE, PRODUCT_CATEGORY_ARRAY } from "config";
import dayjs from "dayjs";
import moment from "moment";
import { useEffect, useState } from "react";
interface InfoProps {
  data: DataProps[];
}

interface DataProps {
  value: any;
  label: string;
}

export const Info = ({ data }: InfoProps) => {
  const [readonly, setReadonly] = useState(false);
  // useEffect(() => {
  //   if (data.is_certificate) {
  //     setReadonly(true);
  //   }
  // }, [data]);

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
      <>
        <ProFormTextArea
          label={"Сургалтын нэр"}
          name="name"
          placeholder="Сургалтын нэр"
          //   fieldProps={inputTextAreaProps}
        />
      </>
      <Row gutter={[24, 24]}>
        <Col span={12}>
          <ProFormDatePicker
            fieldProps={{
              disabledDate: (current) => {
                return current && current > moment().endOf("day");
              },
            }}
            name={"start_date"}
            rules={FORM_ITEM_RULE()}
            placeholder={"Огноо сонгох"}
            label={"Сургалт эхэлсэн огноо"}
            width={300}
          />
        </Col>
        <Col span={12}>
          <ProFormText
            label="Үргэлжилсэн хугацаа"
            name={"end_date"}
            placeholder={"Хоног оруулна уу."}
            //   width={250}
          />
        </Col>
      </Row>
      <ProFormSwitch
        name="is_certificate"
        label="Сертификат"
        style={{
          display: "flex",
        }}
        fieldProps={{
          onChange: (checked) => {
            setReadonly(checked);
          },
        }}
      />
      <SectionContainer
        children={
          <UploadDraggerButton
            name={"certifcateImages"}
            required={false}
            // readonly={!readonly}
          />
        }
      />
    </>
  );
};
