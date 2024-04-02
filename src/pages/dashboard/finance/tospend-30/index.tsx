import ProForm, { ProFormDatePicker } from "@ant-design/pro-form";
import { useDebounceFn, useRequest } from "ahooks";
import { Avatar, Card, notification } from "antd";
import GroupedPerson from "assets/icons/grouped-person.svg";
import { ExportButton } from "components/index";
import { ITable } from "components/table";
import InitTableHeader from "components/table-header";
import { useAtom } from "jotai";
import moment from "moment";
import { useEffect, useState } from "react";
import file from "service/file";
import finance from "service/finance";
import { FinanceStatusToSpend30Array, Spent30 } from "service/finance/type";
import { exportFromTable } from "utils/export";
import { moneyFormat } from "utils/index";
import { atomFinanceToSpend30Form } from "utils/store";
import { CreateService } from "./actions/create";
import { UpdateService } from "./actions/update";

// 30 % зарцуулалт хуудас
const Spend30 = () => {
  const [search, setSearch] = useState<string>("");
  const [form, setForm] = useAtom(atomFinanceToSpend30Form);
  const [create, setCreate] = useState<boolean>(false);

  const list = useRequest(finance.listSpend30, {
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
        <div className="flex gap-6">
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
      </div>
      <Card className="custom-ant-card-padding-remove">
        <div className="p-4 pb-0">
          <InitTableHeader
            search={search}
            setSearch={(e) => {
              setSearch(e);
              searchRun.run({ ...form, query: e });
            }}
            customHeaderTitle="Үйлчлүүлэгчдийн тэтгэвэр,тэтгэмжийн 30 хувийн зарцуулалт"
            searchPlaceHolder="Овог, нэр , регистрийн дугаар "
            refresh={() => list.run({ ...form })}
            setCreate={setCreate}
            addButtonName={"Нэмэх"}
            toolbarItems={
              <div className="flex">
                <ExportButton
                  onClick={() => {
                    exportFromTable(
                      [
                        "Үйлчлүүлэгчдийн тэтгэвэр,тэтгэмжийн 30 хувийн зарцуулалт",
                      ],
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
              dataIndex: "elderlies",
              title: "Үйлчлүүлэгч",
              align: "left",
              render: (value) => (
                <div className="flex gap-2">
                  <div className="bg-gray-100 rounded-2xl flex px-3 py-2 gap-1">
                    <img src={GroupedPerson} alt="GrpupedPerson" />
                    <span className="text-sm text-[#475467] font-normal">
                      {Array.isArray(value) ? value.length : "-"}
                    </span>
                  </div>
                </div>
              ),
            },
            {
              dataIndex: "expense_type",
              title: "Төрөл",
              align: "left",
              render: (value) => (
                <span className="text-sm text-[#475467] font-normal flex text-center">
                  {FinanceStatusToSpend30Array.find((el) => el.value === value)
                    ?.label || "-"}
                </span>
              ),
            },
            {
              dataIndex: "title",
              title: "Нэр",
              render: (value) => (
                <span className="text-sm text-[#475467] font-normal flex text-center">
                  {value || "-"}
                </span>
              ),
            },
            {
              dataIndex: "quantity",
              title: "Тоо/ширхэг",
              render: (value) => (
                <span className="text-sm text-[#475467] font-normal">
                  {value || "-"}
                </span>
              ),
            },
            {
              dataIndex: "amount",
              title: "Мөнгөн дүн",
              align: "center",
              render: (value, record) => (
                <span className="text-sm text-[#475467] font-normal">
                  {moneyFormat(Number(value), "mnt") || "-"}
                </span>
              ),
            },
            {
              dataIndex: "date",
              title: "Огноо",
              align: "left",
              render: (value) => (
                <span className="text-sm text-[#475467] font-normal">
                  {moment(value || 0).format("YYYY-MM-DD") || "-"}
                </span>
              ),
            },
            {
              dataIndex: "description",
              title: "Тайлбар",
              align: "left",
              render: (value) => (
                <span className="text-sm text-[#475467] font-normal">
                  {value || "-"}
                </span>
              ),
            },
            {
              dataIndex: "description",
              title: "Бүртгэсэн ажилтан",
              align: "left",
              render: (_, record) => (
                <div className="flex gap-2 items-center">
                  <Avatar
                    shape="circle"
                    size={25}
                    src={file.fileToUrl(
                      record?.created_employee?.profile?.physical_path || "AS"
                    )}
                  />
                  <span className="text-sm text-[#475467] font-normal">
                    {record?.created_employee?.first_name || "-"}
                  </span>
                </div>
              ),
            },
            {
              dataIndex: "updated_at",
              title: "Бүртгэсэн огноо",
              align: "left",
              render: (value) => (
                <span className="text-sm text-[#475467] font-normal">
                  {moment(value || 0).format("YYYY-MM-DD") || "-"}
                </span>
              ),
            },
          ]}
          RemoveModelConfig={{
            action: finance.deleteSpend30,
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

export default Spend30;
