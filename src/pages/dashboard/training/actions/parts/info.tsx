import {
  ProFormDatePicker,
  ProFormDateRangePicker,
  ProFormItem,
  ProFormSelect,
  ProFormSwitch,
  ProFormTextArea,
} from "@ant-design/pro-form";
import { Avatar, Col, Row } from "antd";
import { SectionContainer, UploadDraggerButton } from "components/index";
import { FORM_ITEM_RULE } from "config";
import moment from "moment";
import file from "service/file";
import { WorkerList } from "service/workers/type";
interface InfoProps {
  data: any[];
  formRef?: any;
  loading: boolean;
  debouncedSearch: any;
}

export const Info = ({ loading, debouncedSearch, data }: InfoProps) => {
  return (
    <>
      <ProFormSelect
        label="Ажилтан"
        name={"employee_id"}
        fieldProps={{
          // showSearch: true,
          loading: loading,
          // filterOption: false,
          onSearch: debouncedSearch,
        }}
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
          />
        </Col>
      </Row>
      <ProFormSwitch
        name="is_certificate"
        label="Сертификат"
        style={{
          display: "flex",
        }}
      />
      <ProFormItem
        shouldUpdate={(a, b) => a.is_certificate !== b.is_certificate}
      >
        {(form) => {
          const value = form.getFieldValue("is_certificate");
          return (
            value && (
              <SectionContainer
                children={
                  <UploadDraggerButton
                    max={1}
                    label={"Сертификат хавсаргах"}
                    name={"certificate_id"}
                    required={false}
                  />
                }
              />
            )
          );
        }}
      </ProFormItem>
    </>
  );
};
