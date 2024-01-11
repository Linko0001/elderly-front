import {
  ProFormDateTimePicker,
  ProFormItem,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from "@ant-design/pro-form";
import { Button, Space, Switch } from "antd";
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

export const HealtInfo = () => {
  return (
    <SectionContainer label="Эрүүл мэндийн байдал">
      <SectionInlineField
        label="Байнгын асаргаа шаардлагатай эсэх"
        children={
          <ProFormSwitch
            name={"ongoing-care"}
            // label="Байнгын асаргаа шаардлагатай эсэх"
            className=""
          />
        }
      />
      <SectionInlineField
        label="Хөгжлийн бэрхшээлтэй эсэх"
        children={
          <Switch
            // name={"ongoing-care"}
            // label="Байнгын асаргаа шаардлагатай эсэх"
            className=""
          />
        }
      />
      <SectionField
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
        label={"Архаг хууч өвчин"}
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
    </SectionContainer>
  );
};
