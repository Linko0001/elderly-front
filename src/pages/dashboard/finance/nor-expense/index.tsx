import ProForm, { ProFormDatePicker } from "@ant-design/pro-form";
import { useDebounceFn, useRequest } from "ahooks";
import { Button, Card, notification } from "antd";
import { ExportButton } from "components/index";
import { ITable } from "components/table";
import InitTableHeader from "components/table-header";
import { useAtom } from "jotai";
import moment from "moment";
import { useEffect, useState } from "react";
import { IoSettingsOutline } from "react-icons/io5";
import finance from "service/finance";
import { Type } from "service/finance/type";
import { exportFromTable } from "utils/export";
import { moneyFormat } from "utils/index";
import { atomFinanceNormative } from "utils/store";
import { AddBudget } from "./action/add_budge";
import NormativeExpenseDetail from "./normative_detail";

// Норматив зарцуулалт хуудас
const NormativeExpense = () => {
  const [search, setSearch] = useState<string>("");
  const [form, setForm] = useAtom(atomFinanceNormative);
  const [addBudget, setAddBudget] = useState<boolean>(false);

  const list = useRequest(finance.listNorBudget, {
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

  console.log(list?.data?.items.flatMap((el) => el.types));
  const searchRun = useDebounceFn(list.run, { wait: 1000 });

  return (
    <div className="flex flex-col gap-4">
      <div className="my-3 custom-ant-card-padding-remove pt-6 pl-6 bg-[#fff] rounded-lg">
        <div className="flex gap-6 justify-between">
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
              Жилийн батлагдсан төсөв:
              <span className="text-gray-900">36'3000'00</span>
            </p>
            <p className="text-gray-500 text-base font-medium mt-2">
              Норматив зардал:
              <span className="text-gray-900">36'3000'00</span>
            </p>
            <p className="text-gray-500 text-base font-medium mt-2">
              Сүүлд шинэчилсэн:
              <span className="text-gray-900">2023/02/08</span>
            </p>
          </ProForm>
          <Button
            className="flex items-center font-medium gap-1 mr-4"
            icon={<IoSettingsOutline size={20} />}
            type="primary"
            size="large"
            onClick={() => setAddBudget(true)}
          >
            Төсөв засах
          </Button>
        </div>
      </div>
      <Card className="custom-ant-card-padding-remove">
        <div className="p-4 pb-0">
          <InitTableHeader
            search={search}
            setSearch={(e) => {
              setSearch(e);
              searchRun.run({ ...form, query: e });
            }}
            customHeaderTitle="Норматив зардал"
            searchPlaceHolder="Хайх"
            hideCreate
            refresh={() => list.run({ ...form })}
            toolbarItems={
              <div className="flex">
                <ExportButton
                  onClick={() => {
                    exportFromTable(
                      ["Норматив зардал"],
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
        <ITable<Type>
          scroll={{ x: 1400 }}
          total={list.data?.total}
          loading={list.loading}
          dataSource={list?.data?.items.flatMap((el) => el.types) || []}
          refresh={(values) => list.run({ ...form, ...values })}
          form={form}
          setForm={setForm}
          hideAction
          columns={[
            {
              dataIndex: "title",
              title: "Нэр",
              align: "left",
              render: (value) => (
                <div className="flex gap-2">
                  <span className="text-sm text-[#475467] font-normal">
                    {value || "-"}
                  </span>
                </div>
              ),
            },
            {
              dataIndex: "budget",
              title: "Батлагдсан төсөв",
              render: (value) => (
                <span className="text-sm text-[#475467] font-normal flex text-center">
                  {moneyFormat(value as number) + " ₮" || "-"}
                </span>
              ),
            },
            {
              dataIndex: ["elderly", "age"],
              title: "1 сар",
              width: 65,
              render: (value) => (
                <span className="text-sm text-[#475467] font-normal">
                  {value || "-"}
                </span>
              ),
            },
            {
              dataIndex: ["elderly", "gender"],
              title: "2 сар",
              width: 65,
              align: "center",
              render: (value) => (
                <span className="text-sm text-[#475467] font-normal">
                  {value || "-"}
                </span>
              ),
            },
            {
              dataIndex: ["elderly", "education"],
              title: "3 сар",
              align: "left",
              width: 65,
              render: (value) => (
                <span className="text-sm text-[#475467] font-normal">
                  {value || "-"}
                </span>
              ),
            },
            {
              dataIndex: "movement_type",
              title: "4 сар",
              align: "left",
              width: 65,
              render: (value) => (
                <span className="text-sm text-[#475467] font-normal">
                  {" "}
                  {value || "-"}
                </span>
              ),
            },
            {
              dataIndex: "unique_number",
              title: "5 сар",
              align: "center",
              width: 65,
              render: (value) => (
                <span className="text-sm text-[#475467] font-normal">
                  {value || "-"}
                </span>
              ),
            },
            {
              dataIndex: "unique_number",
              title: "6 сар",
              align: "center",
              width: 65,
              render: (value) => (
                <span className="text-sm text-[#475467] font-normal">
                  {value || "-"}
                </span>
              ),
            },
            {
              dataIndex: "create",
              title: "7 сар",
              align: "center",
              width: 65,
              render: (value) => (
                <span className="text-sm text-[#475467] font-normal">
                  {value || "-"}
                </span>
              ),
            },
            {
              dataIndex: "sa",
              title: "8 сар",
              align: "center",
              width: 65,
              render: (value) => (
                <span className="text-sm text-[#475467] font-normal">
                  {value || "-"}
                </span>
              ),
            },
            {
              dataIndex: "s",
              title: "9 сар",
              align: "center",
              width: 65,
              render: (value) => (
                <span className="text-sm text-[#475467] font-normal">
                  {value || "-"}
                </span>
              ),
            },
            {
              dataIndex: "as",
              title: "10 сар",
              align: "center",
              width: 65,
              render: (value) => (
                <span className="text-sm text-[#475467] font-normal">
                  {value || "-"}
                </span>
              ),
            },
            {
              dataIndex: "as",
              title: "11 сар",
              align: "center",
              width: 65,
              render: (value) => (
                <span className="text-sm text-[#475467] font-normal">
                  {value || "-"}
                </span>
              ),
            },
            {
              dataIndex: "as",
              title: "12 сар",
              align: "center",
              width: 65,
              render: (value) => (
                <span className="text-sm text-[#475467] font-normal">
                  {value || "-"}
                </span>
              ),
            },
            {
              dataIndex: "remaining_amount",
              title: "Үлдэгдэл",
              align: "center",
              width: 95,
              render: (value) => (
                <span className="text-base text-[#475467] font-medium">
                  {value || 0}
                </span>
              ),
            },
          ]}
        />
      </Card>

      <NormativeExpenseDetail />

      <AddBudget
        data={addBudget}
        onCancel={() => setAddBudget(false)}
        onFinish={async () => {
          run();
          setAddBudget(false);
        }}
      />
    </div>
  );
};

export default NormativeExpense;
