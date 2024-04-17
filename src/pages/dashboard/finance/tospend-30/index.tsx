import ProForm from "@ant-design/pro-form";
import { useDebounceFn, useRequest } from "ahooks";
import { Card, notification } from "antd";
import GroupedPerson from "assets/icons/grouped-person.svg";
import { CardSelect } from "components/card-select";
import { ExportButton } from "components/index";
import { Profile } from "components/profile";
import { ITable } from "components/table";
import InitTableHeader from "components/table-header";
import dayjs from "dayjs";
import { atom, useAtom } from "jotai";
import moment from "moment";
import { useEffect, useState } from "react";
import finance from "service/finance";
import { FinanceStatusToSpend30Array, Spent30 } from "service/finance/type";
import { exportFromTable } from "utils/export";
import { moneyFormat } from "utils/index";
import { CreateService } from "./actions/create";
import { UpdateService } from "./actions/update";
import { PageCard } from "components/card";

export interface FormInterface {
  year: number;
  month: number;
}

const paramForm = atom<FormInterface>({
  year: dayjs().year(),
  month: dayjs().month() + 1,
});

// 30 % зарцуулалт хуудас
const Spend30 = () => {
  const [search, setSearch] = useState<string>("");
  const [form, setForm] = useAtom(paramForm);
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
              {moneyFormat(list.data?.register)}
            </span>
          </p>
          <p className="text-gray-500 text-base font-medium mt-2">
            Зарцуулалт:{" "}
            <span className="text-gray-900">
              {list.data?.expense ? moneyFormat(list.data?.expense) : 0}
            </span>
          </p>
          <p className="text-gray-500 text-base font-medium mt-2">
            Сүүлд шинэчилсэн:
            <span className="text-gray-900 ml-1">
              {dayjs(list.data?.updated_at).format("YYYY/MM/DD")}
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
          dataSource={list?.data?.items || []}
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
              render: (_, record) => <Profile user={record.created_employee} />,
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
      </PageCard>
    </div>
  );
};

export default Spend30;
