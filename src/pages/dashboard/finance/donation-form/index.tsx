import ProForm, {
  ProFormInstance,
  ProFormSelect
} from "@ant-design/pro-form";
import { useRequest } from "ahooks";
import { notification } from "antd";
import { CardSelect } from "components/card-select";
import dayjs from "dayjs";
import { atom, useAtom } from "jotai";
import { useEffect, useRef, useState } from "react";
import finance from "service/finance";
import { FilterMoneyline, FinanceDonationTypeArray } from "service/finance/type";
import { moneyFormat } from "utils/index";
import { FormInterface } from "../tospend-30";
import MoneyPage from "./money";
import OtherPage from "./others";

const paramForm = atom<FormInterface>({ year: dayjs().year(), month: dayjs().month() + 1 });

const DonationToForm = () => {
  const formRef = useRef<ProFormInstance>();
  const [page, setPage] = useState<string>("money");
  const [search, setSearch] = useState<string>("");
  const [form, setForm] = useAtom(paramForm);

  const list = useRequest(finance.listDonationMoney, {
    manual: true,
    onError: (err) => notification.error({
      message: err.message,
    }),
  });

  const run = () => {
    list.run({
      ...form,
      query: search,
      donation_type: formRef.current?.getFieldValue("type") === "money" ? FilterMoneyline.Money : FilterMoneyline.Other,
    });
  };

  useEffect(() => {
    run();
  }, [form]);


  return (
    <div className="flex flex-col gap-4">
      <div className="custom-ant-card-padding-remove p-4 pl-6 bg-[#fff] rounded-lg flex justify-between">
        <ProForm submitter={false} className="flex gap-6" formRef={formRef}>
          <CardSelect
            label={"Он"}
            onChange={(e) => setForm({ ...form, year: e })}
            value={form.year}
            options={Array.from({ length: dayjs().year() - 1999 }, (_, i) => ({
              label: `${dayjs().year() - i}`,
              value: dayjs().year() - i,
            }))}
            size="md" />
          <CardSelect
            label={"Сар"}
            onChange={(e) => setForm({ ...form, month: e })}
            value={form.month}
            options={Array.from({ length: 12 }, (_, i) => ({
              label: i + 1,
              value: i + 1,
            }))} />
          <ProFormSelect
            name={"type"}
            noStyle
            width={250}
            options={FinanceDonationTypeArray.map((el) => ({ ...el }))}
            initialValue={FinanceDonationTypeArray[0].value}
            fieldProps={{
              onChange: (value: string) => {
                setPage(value);
                run();
              },
            }} />
          <p className="text-gray-500 text-base font-medium mt-2">
            Нийт хандив: <span className="text-gray-900">{moneyFormat(list?.data?.register)}</span>
          </p>
          <p className="text-gray-500 text-base font-medium mt-2">
            Зарцуулалт: <span className="text-gray-900">{moneyFormat(list?.data?.expense)}</span>
          </p>
          <p className="text-gray-500 text-base font-medium mt-2">
            Сүүлд шинэчилсэн:
            <span className="text-gray-900">{dayjs(list?.data?.updated_at).format("YYYY/MM/DD")}</span>
          </p>
        </ProForm>
      </div>



      {page === "money" ? (
        <div>
          <MoneyPage refresh={list.refresh} form={form} data={list.data} loading={list.loading} />
        </div>
      ) : (
        <div>
          <OtherPage refresh={list.refresh} form={form} data={list.data} loading={list.loading} />
        </div>
      )}
    </div>
  );
};

export default DonationToForm;