import {
  ProFormDatePicker,
  ProFormInstance,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from "@ant-design/pro-form";
import { Col, Row } from "antd";
import { SectionContainer, UploadDraggerButton } from "components/index";
import { FORM_ITEM_RULE } from "config";
import moment from "moment";
import { useState } from "react";
interface InfoProps {
  data: DataProps[];
  formRef?: ProFormInstance;
}

interface DataProps {
  value: any;
  label: string;
}

export const Info = ({ data, formRef }: InfoProps) => {
  const [readonly, setReadonly] = useState(
    formRef?.getFieldValue("is_certificate") || false
  );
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
          rules={FORM_ITEM_RULE()}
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
          <ProFormDatePicker
            label="Сургалт дууссан огноо"
            name={"end_date"}
            rules={FORM_ITEM_RULE()}
            placeholder={"Огноо сонгох"}
            width={300}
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
      {readonly && (
        <SectionContainer
          children={
            <UploadDraggerButton
              label={"Сертификат хавсаргах"}
              name={"certifcateImages"}
            />
          }
        />
      )}
    </>
  );
};
