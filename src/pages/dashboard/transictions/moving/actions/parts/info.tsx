import {
  ProFormDatePicker,
  ProFormDateTimePicker,
  ProFormItem,
  ProFormSelect,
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
import { BiSearch } from "react-icons/bi";
import merchantService from "service/merchantService";
import { ServiceStatusType } from "service/merchantService/type";
import { ProductType } from "service/product/type";

export const Info = () => {
  //   const title =
  //     (type === ProductType.event && "Event") ||
  //     (type === ProductType.coupon && "Coupon") ||
  //     ProductType.product;
  return (
    <div>
      <SectionField
        label="Асруулагч"
        children={
          <ProFormText
            name={"text"}
            placeholder={"Хайх"}
            fieldProps={{
              size: "large",
              className: "text-sm flex",
              prefix: <BiSearch color="#66708066" size={20} />,
            }}
          />
        }
      />
      <SectionField
        label="Шилжилтийн төрөл"
        children={
          <ProFormText
            name={"бday"}
            // placeholder={"Өөрийн хүсэлтээр гарах"}
            disabled
            initialValue={"Асрамжийн газар хооронд шилжих"}
            //   width={250}
          />
        }
      />
      <SectionField
        label="Шилжсэн газар"
        children={
          <ProFormSelect
            name={"employ_name"}
            options={PRODUCT_CATEGORY_ARRAY.map((el) => ({ ...el }))}
            rules={FORM_ITEM_RULE()}
            placeholder={"Сонгоно уу."}
          />
        }
      />
      <SectionField
        label={"Шалтгаан"}
        children={
          <>
            <ProFormTextArea
              name="care-reason"
              placeholder="Шилжих болсон шалтгааныг дэлгэрэнгүй бичнэ үү."
              //   fieldProps={inputTextAreaProps}
            />
          </>
        }
      />
      <SectionField
        label={"Тайлбар"}
        children={
          <>
            <ProFormTextArea
              name="care-reason"
              placeholder="Дэлгэрэнгүй тайлбар."
              //   fieldProps={inputTextAreaProps}
            />
          </>
        }
      />
      <SectionField
        label="Файл хавсаргах"
        children={
          <UploadDraggerButton name={"bannerImages"} required={false} />
        }
      />
    </div>
  );
};
