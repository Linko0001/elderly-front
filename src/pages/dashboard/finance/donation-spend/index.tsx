import ProForm, { ProFormDatePicker } from "@ant-design/pro-form";
import { useDebounceFn, useRequest } from "ahooks";
import { Avatar, Card, notification } from "antd";
import { ExportButton } from "components/index";
import { ITable } from "components/table";
import InitTableHeader from "components/table-header";
import { useAtom } from "jotai";
import { useEffect, useState } from "react";
import finance from "service/finance";
import { exportFromTable } from "utils/export";
import { atomFinanceToDonationSpend } from "utils/store";
import { Spent30 } from "service/finance/type";
import { moneyFormat } from "utils/index";
import moment from "moment";
import file from "service/file";
import { CreateService } from "./actions/create";
import { UpdateService } from "./actions/update";
import { Profile } from "components/profile";
import dayjs from "dayjs";

const DonationToSpend = () => {
  const [search, setSearch] = useState<string>("");
  const [form, setForm] = useAtom(atomFinanceToDonationSpend);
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
      <div className="my-3 custom-ant-card-padding-remove pt-6 pl-6 bg-[#fff] rounded-lg flex justify-between">
        <ProForm submitter={false} className="flex gap-6">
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
          <p className="text-gray-500 text-base font-medium mt-2">
            Бүрдүүлэлт: <span className="text-gray-900">36'3000'00</span>
          </p>
          <p className="text-gray-500 text-base font-medium mt-2">
            Зарцуулалт: <span className="text-gray-900">36'3000'00</span>
          </p>
          <p className="text-gray-500 text-base font-medium mt-2">
            Сүүлд шинэчилсэн:
            <span className="text-gray-900">36'3000'00</span>
          </p>
          <p className="text-gray-500 text-base font-medium mt-2">
            Мэдээ оруулах эцсийн огноо:
            <span className="text-gray-900">2023/02/08</span>
          </p>
        </ProForm>
      </div>
      <Card className="custom-ant-card-padding-remove">
        <div className="p-4 pb-0">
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
        <ITable<Spent30>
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
              display: record?.title,
              title: "Remove",
            }),
          }}
        />
      </Card>
    </div>
  );
};

export default DonationToSpend;
