import {
  ProFormDatePicker,
  ProFormDateTimePicker,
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

export const Info = () => {
  //   const title =
  //     (type === ProductType.event && "Event") ||
  //     (type === ProductType.coupon && "Coupon") ||
  //     ProductType.product;
  return (
    <SectionContainer label="Ерөнхий мэдээлэл">
      <div className="flex flex-row gap-2">
        <SectionField
          label="Асруулагчийн овог"
          children={
            <ProFormText name={"lastname"} placeholder={"Овог"} width={250} />
          }
        />
        <SectionField
          label="Асруулагчийн нэр"
          children={
            <ProFormText name={"firstname"} placeholder={"Нэр"} width={250} />
          }
        />
      </div>
      <div className="flex flex-row gap-2">
        <SectionField
          label="Регистрийн дугаар"
          children={
            <ProFormText
              name={"description"}
              placeholder={"Регистр"}
              width={250}
            />
          }
        />
        <SectionField
          label="Нас"
          children={
            <ProFormSelect
              name={"category"}
              options={PRODUCT_CATEGORY_ARRAY.map((el) => ({ ...el }))}
              rules={FORM_ITEM_RULE()}
              width={120}
            />
          }
        />
        <SectionField
          label="Хүйс"
          children={
            <ProFormSelect
              name={"category"}
              options={PRODUCT_CATEGORY_ARRAY.map((el) => ({ ...el }))}
              rules={FORM_ITEM_RULE()}
              width={120}
            />
          }
        />
      </div>
      <div className="flex flex-row gap-2">
        <SectionField
          label={"Асрамжид ирсэн огноо"}
          children={
            <>
              <ProFormDatePicker
                name={"start_date"}
                rules={FORM_ITEM_RULE()}
                width={250}
                placeholder={"Огноо сонгох"}
              />
            </>
          }
        />
        <SectionField
          label={"Гарсан огноо"}
          children={
            <>
              <ProFormDatePicker
                name={"end_date"}
                rules={FORM_ITEM_RULE()}
                width={250}
                placeholder={"Огноо сонгох"}
              />
            </>
          }
        />
      </div>
      <SectionField
        label={"Асруулж байгаа шалтгаан"}
        children={
          <>
            <ProFormTextArea
              name="care-reason"
              placeholder="Асруулах болсон шалтгааныг дэлгэрэнгүй бичнэ үү."
              //   fieldProps={inputTextAreaProps}
            />
          </>
        }
      />
      <SectionField
        label="Боловсрол"
        children={
          <ProFormSelect
            name={"category"}
            options={PRODUCT_CATEGORY_ARRAY.map((el) => ({ ...el }))}
            rules={FORM_ITEM_RULE()}
            placeholder={"Сонгоно уу."}
            // width={120}
          />
        }
      />
    </SectionContainer>
  );
};
