import ProForm from "@ant-design/pro-form";
import { useDebounceFn, useRequest } from "ahooks";
import { notification } from "antd";
import { CardSelect } from "components/card-select";
import { ExportButton } from "components/index";
import { Profile } from "components/profile";
import { ITable } from "components/table";
import InitTableHeader from "components/table-header";
import dayjs from "dayjs";
import { atom, useAtom } from "jotai";
import { useEffect, useState } from "react";
import finance from "service/finance";
import { DonationExpenseInterface } from "service/finance/type";
import { exportFromTable } from "utils/export";
import { moneyFormat } from "utils/index";
import { FormInterface } from "../tospend-30";
import { CreateService } from "./actions/create";
import { UpdateService } from "./actions/update";
import { PageCard } from "components/card";

const paramForm = atom<FormInterface>({
  year: dayjs().year(),
  month: dayjs().month() + 1,
});

const DonationToSpend = () => {
  const [search, setSearch] = useState<string>("");
  const [form, setForm] = useAtom(paramForm);
  const [create, setCreate] = useState<boolean>(false);

  const list = useRequest(finance.listDonationSpend, {
    manual: true,
    onError: (err) =>
      notification.error({
        message: err.message,
      }),
  });

  const run = () => {
    list.run({
      ...form,
      query: search,
    });
  };

  useEffect(() => {
    run();
  }, [form]);

  const searchRun = useDebounceFn(list.run, { wait: 1000 });

  return (
    <div className="flex flex-col gap-4">
      <div className="custom-ant-card-padding-remove p-4 pl-6 bg-[#fff] rounded-lg flex justify-between">
        <ProForm submitter={false} className="flex gap-6">
          <CardSelect
            label={"Он"}
            onChange={(e) => setForm({ ...form, year: e })}
            value={form.year}
            options={Array.from({ length: dayjs().year() - 1999 }, (_, i) => ({
              label: `${dayjs().year() - i}`,
              value: dayjs().year() - i,
            }))}
            size="md"
          />
          <CardSelect
            label={"Сар"}
            onChange={(e) => setForm({ ...form, month: e })}
            value={form.month}
            options={Array.from({ length: 12 }, (_, i) => ({
              label: i + 1,
              value: i + 1,
            }))}
          />
          <p className="text-gray-500 text-base font-medium mt-2">
            Бүрдүүлэлт:{" "}
            <span className="text-gray-900">
              {moneyFormat(list?.data?.register)}
            </span>
          </p>
          <p className="text-gray-500 text-base font-medium mt-2">
            Зарцуулалт:{" "}
            <span className="text-gray-900">
              {moneyFormat(list?.data?.expense)}
            </span>
          </p>
          <p className="text-gray-500 text-base font-medium mt-2">
            Сүүлд шинэчилсэн:
            <span className="text-gray-900 ml-1">
              {dayjs(list?.data?.updated_at).format("YYYY/MM/DD")}
            </span>
          </p>
          {/* <p className="text-gray-500 text-base font-medium mt-2">
            Мэдээ оруулах эцсийн огноо:
            <span className="text-gray-900">2023/02/08</span>
          </p> */}
        </ProForm>
      </div>
      <PageCard xR>
        <div className="px-2 py-0">
          <InitTableHeader
            search={search}
            setSearch={(e) => {
              setSearch(e);
              searchRun.run({ ...form, query: e });
            }}
            customHeaderTitle="Хандивын зарцуулалт"
            searchPlaceHolder="Хайх..."
            refresh={() => list.run({ ...form })}
            setCreate={setCreate}
            addButtonName={"Нэмэх"}
            toolbarItems={
              <div className="flex">
                <ExportButton
                  onClick={() => {
                    exportFromTable(
                      ["Хандивын зарцуулалт"],
                      window.document.getElementById(
                        "main-table"
                      ) as HTMLElement,
                      window
                    );
                  }}
                />
              </div>
            }
          />
        </div>
        <ITable<DonationExpenseInterface>
          scroll={{ x: 1400 }}
          total={list.data?.total}
          loading={list.loading}
          dataSource={list?.data?.items ?? []}
          refresh={(values) => list.run({ ...form, ...values })}
          form={form}
          setForm={setForm}
          CreateComponent={CreateService}
          create={create as boolean}
          setCreate={setCreate}
          actionWidth={80}
          UpdateComponent={UpdateService}
          columns={[
            {
              dataIndex: "description",
              title: "Зориулалт",
              align: "left",
            },
            {
              dataIndex: "amount",
              title: "Шилжүүлсэн огноо",
              align: "center",
              render: (value, record) => (
                <span className="text-sm text-[#475467] font-normal">
                  {moneyFormat(Number(value), "mnt") || "-"}
                </span>
              ),
            },

            {
              dataIndex: "description",
              title: "Бүртгэсэн ажилтан",
              align: "left",
              render: (_, record) => <Profile user={record.created_employee} />,
            },
            {
              dataIndex: "updated_at",
              title: "Бүртгэсэн огноо",
              align: "left",
              renderText: (value) => (
                <span className="text-sm text-[#475467] font-normal">
                  {dayjs(value || 0).format("YYYY-MM-DD") || "-"}
                </span>
              ),
            },
          ]}
          RemoveModelConfig={{
            action: finance.deleteDonationSpend,
            config: (record) => ({
              uniqueKey: record?.id,
              display: record?.description,
              title: "Remove",
            }),
          }}
        />
      </PageCard>
    </div>
  );
};

export default DonationToSpend;
