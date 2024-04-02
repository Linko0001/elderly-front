import {
  ProFormDatePicker,
  ProFormDigit,
  ProFormInstance,
  ProFormSelect,
  ProFormTextArea,
} from "@ant-design/pro-form";
import { useRequest } from "ahooks";
import { Col, Row, notification } from "antd";
import { UploadButton } from "components/index";
import { FORM_ITEM_RULE } from "config";
import { debounce } from "lodash";
import moment from "moment";
import { useEffect, useRef, useState } from "react";
import finance from "service/finance";
import { moneyFormat } from "utils/index";

interface SelectOption {
  value: number;
  label: React.ReactNode;
}

export const Info = ({ formRef }: any) => {
  const [amount, setAmount] = useState(0);
  const list = useRequest(finance.listNorBudget, {
    manual: true,
    onError: (err) =>
      notification.error({
        message: err.message,
      }),
  });

  useEffect(() => {
    list.run({ current: 1, pageSize: 20 });
  }, []);

  const debouncedSearchElderlies = debounce((value) => {
    list.run({
      current: 1,
      pageSize: 20,
      status: 6,
      query: value,
    });
  }, 1000);

  const dataList = list?.data?.items.flatMap((el) => el.types);

  console.log(formRef.current, "sd");
  return (
    <>
      <ProFormDatePicker
        fieldProps={{
          disabledDate: (current) => {
            return current && current > moment().endOf("day");
          },
        }}
        name={"date"}
        rules={FORM_ITEM_RULE()}
        placeholder={"Огноо сонгох"}
        label={"Огноо"}
      />
      <ProFormSelect
        name={"normative_type_id"}
        label="Норматив зардлын төрөл"
        shouldUpdate
        // className="mupltiple-selecter"
        fieldProps={{
          showSearch: true,
          loading: list.loading,
          filterOption: false,
          onSearch: debouncedSearchElderlies,
        }}
        required
        // mode="multiple"
        placeholder="Сонгох"
        options={dataList?.reduce<SelectOption[]>((acc, record) => {
          acc.push({
            label: (
              <div className="flex gap-2 items-center">
                <span>{`${record?.title}`}</span>
              </div>
            ),
            value: record?.id,
          });
          return acc;
        }, [])}
      />
      <ProFormDigit
        name={"amount"}
        fieldProps={{
          addonAfter: "₮",
          onChange: (e: any) => {
            console.log(e, "sda");
            setAmount(e);
          },
        }}
        placeholder={"21’000’000"}
        label={"Зарцуулалт"}
        rules={FORM_ITEM_RULE()}
        convertValue={(value) => moneyFormat(value)}
      />
      <ProFormTextArea
        name={"description"}
        placeholder={"Тайлбар"}
        label={"Тайлбар"}
        rules={FORM_ITEM_RULE()}
      />
      <Row gutter={[24, 24]}>
        <Col span={12}>
          <UploadButton
            required={amount > 20000000 ? true : false}
            name={"order_files"}
            label="Тушаал"
            extra="PNG, JPG, PDF (хэмжээ: 800x400px)"
          />
        </Col>
        <Col span={12}>
          <UploadButton
            required={amount > 20000000 ? true : false}
            name={"meeting_note_files"}
            label="Хурлын тэмдэглэл"
            extra="PNG, JPG, PDF (хэмжээ: 800x400px)"
          />
        </Col>
      </Row>
      <Row gutter={[24, 24]}>
        <Col span={12}>
          <UploadButton
            required={amount > 20000000 ? true : false}
            name={"contract_files"}
            label="Гэрээ"
            extra="PNG, JPG, PDF (хэмжээ: 800x400px)"
          />
        </Col>
        <Col span={12}>
          <UploadButton
            required={amount > 20000000 ? true : false}
            name={"advice_files"}
            label="Зөвлөмж"
            extra="PNG, JPG, PDF (хэмжээ: 800x400px)"
          />
        </Col>
      </Row>
    </>
  );
};
