import ProForm, {
  ProFormDatePicker,
  ProFormInstance,
  ProFormSelect,
} from "@ant-design/pro-form";
import moment from "moment";
import React, { useRef } from "react";
import { FinanceDonationTypeArray } from "service/finance/type";
import MoneyPage from "./money";
import OtherPage from "./others";

const DonationToForm = () => {
  const formRef = useRef<ProFormInstance>();
  const [page, setPage] = React.useState<string>("money");

  return (
    <div className="flex flex-col gap-4">
      <div className="my-3 custom-ant-card-padding-remove pt-6 pl-6 bg-[#fff] rounded-lg flex justify-between">
        <ProForm submitter={false} formRef={formRef}>
          <div className="flex gap-6">
            <ProFormDatePicker.Month
              name="month"
              placeholder={"Жил сарыг сонгоно уу"}
              fieldProps={{
                size: "large",
                disabledDate: (current) => {
                  return current && current > moment().endOf("day");
                },
              }}
              initialValue={moment().toDate()}
            />
            <ProFormSelect
              name={"type"}
              shouldUpdate
              options={FinanceDonationTypeArray.map((el) => ({ ...el }))}
              initialValue={FinanceDonationTypeArray[0].value}
              fieldProps={{
                onChange: (value: string) => {
                  setPage(value);
                },
              }}
            />
            <p className="text-gray-500 text-base font-medium mt-2">
              Нийт хандив: <span className="text-gray-900">36'3000'00</span>
            </p>
            <p className="text-gray-500 text-base font-medium mt-2">
              Зарцуулалт: <span className="text-gray-900">36'3000'00</span>
            </p>
            <p className="text-gray-500 text-base font-medium mt-2">
              Сүүлд шинэчилсэн:
              <span className="text-gray-900">36'3000'00</span>
            </p>
          </div>
        </ProForm>
      </div>
      {page === "money" ? (
        <div>
          <MoneyPage />
        </div>
      ) : (
        <div>
          <OtherPage />
        </div>
      )}
    </div>
  );
};

export default DonationToForm;
