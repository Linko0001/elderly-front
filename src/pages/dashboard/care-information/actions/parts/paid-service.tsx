import {
  ProFormDatePicker,
  ProFormDateTimePicker,
  ProFormItem,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from "@ant-design/pro-form";
import { Button, Card, Space } from "antd";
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

export const PaidService = () => {
  //   const title =
  //     (type === ProductType.event && "Event") ||
  //     (type === ProductType.coupon && "Coupon") ||
  //     ProductType.product;
  return (
    <Card>
      <div className="rounded flex flex-row w-full">
        <div className="rounded-tl-lg rounded-bl-lg w-[30%] bg-[#F5F8F8] text-base font-normal flex justify-center p-2">
          Ор хоног
        </div>
        <div className="w-[70%] p-2 bg-[#E7EDEE] text-base font-normal rounded-tr-lg rounded-br-lg text-[#98A2B3]">
          <span className="ml-2">50’000₮</span>
        </div>
      </div>

      <div className="flex flex-row gap-2 mt-3">
        <SectionField
          label={"Асаргаа эхлэх огноо"}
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
          label="Хоног"
          children={
            <ProFormText
              name={"бday"}
              placeholder={"Хоног оруулна уу."}
              width={250}
            />
          }
        />
      </div>
      <div className="rounded flex flex-row w-full mb-3">
        <div className="rounded-tl-lg rounded-bl-lg w-[30%] bg-[#F5F8F8] text-base font-normal flex justify-center p-2">
          Нийт
        </div>
        <div className="w-[70%] p-2 bg-[#E7EDEE] text-base font-normal rounded-tr-lg rounded-br-lg text-[#98A2B3]">
          <span className="ml-2">50’000₮</span>
        </div>
      </div>
      <SectionInlineField
        label="Асран хамгаалагч байгаа эсэх"
        children={
          <ProFormSwitch
            name={"ongoing-care"}
            // label="Байнгын асаргаа шаардлагатай эсэх"
            className="mt-3"
          />
        }
      />
    </Card>
  );
};
