import { useDebounceFn, useRequest } from "ahooks";
import { Avatar, Card, Tag, notification } from "antd";
import { ExportButton, FilterForm } from "components/index";
import { ITable } from "components/table";
import InitTableHeader from "components/table-header";
import { TransictionsStatus } from "config";
import { useAtom } from "jotai";
import moment from "moment";
import { useEffect, useState } from "react";
import file from "service/file";
import transictions from "service/transictions";
import { TransictiontypeList } from "service/transictions/types";
import { exportFromTable } from "utils/export";
import { atomTransictionMovingForm } from "utils/store";
import { getColor } from "..";
import { DetailService } from "../actions/detail";
import { UserOutlined } from "@ant-design/icons";
import { ProFormDatePicker } from "@ant-design/pro-form";
import { CreateService } from "../actions/create";

const DonationToSpend = () => {
  const [form, setForm] = useAtom(atomTransictionMovingForm);
  const [search, setSearch] = useState<string>("");
  const [create, setCreate] = useState<boolean>(false);
  const [filter, setFilter] = useState<any>({
    page: 0,
    pageSize: 20,
  });
  const list = useRequest(transictions.list, {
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
      movement_type: 11, // Өөр асрамж руу шилжсэн үед movement type Ийг 11 болгож хүсэлт дуудна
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
          <ProFormDatePicker.Month
            name="month"
            placeholder={"Жил сарыг сонгоно уу"}
            fieldProps={{
              size: "large",
            }}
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
            customHeaderTitle="Хандивын зарцуулалт"
            searchPlaceHolder="Овог, нэр , регистрийн дугаар "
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
        <ITable<TransictiontypeList>
          scroll={{ x: 1400 }}
          total={list.data?.total}
          loading={list.loading}
          dataSource={list?.data?.items ?? []}
          refresh={(values) => list.run({ ...form, ...values })}
          DetailComponent={DetailService}
          form={form}
          setForm={setForm}
          CreateComponent={CreateService}
          create={create as boolean}
          setCreate={setCreate}
          UpdateComponent={CreateService}
          columns={[
            {
              dataIndex: ["elderly", "family_name"],
              title: "Зарлага хүлээн авсан банк",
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
              dataIndex: ["elderly", "first_name"],
              title: "Зарлага хүлээн авсан данс",
              align: "left",
              render: (value) => (
                <span className="text-sm text-[#475467] font-normal flex text-center">
                  {value || "-"}
                </span>
              ),
            },
            {
              dataIndex: ["elderly", "rd"],
              title: "Гүйлгээний дүн",
              render: (value) => (
                <span className="text-sm text-[#475467] font-normal flex text-center">
                  {value || "-"}
                </span>
              ),
            },
            {
              dataIndex: ["elderly", "age"],
              title: "Зориулалт",
              render: (value) => (
                <span className="text-sm text-[#475467] font-normal">
                  {value || "-"}
                </span>
              ),
            },
            {
              dataIndex: ["elderly", "gender"],
              title: "Шилжүүлсэн огноо",
              align: "center",
              render: (_, record) => (
                <span className="text-sm text-[#475467] font-normal">
                  {record?.elderly?.gender === 0 ? "Эр" : "Эм"}
                </span>
              ),
            },
            {
              dataIndex: ["elderly", "education"],
              title: "Бүртгэсэн ажилтан",
              align: "left",
              render: (value) => (
                <span className="text-sm text-[#475467] font-normal">
                  {value || "-"}
                </span>
              ),
            },
            {
              dataIndex: "movement_type",
              title: "Бүртгэсэн огноо",
              align: "left",
              // render: (value) => (
              //   <span className="text-sm text-[#475467] font-normal">
              //     <Tag color={getColor(value as number)}>
              //       <span className="text-xs text-[#black] font-normal">
              //         {
              //           (TransictionsStatus as { [key: string]: string })[
              //             value as number
              //           ]
              //         }
              //       </span>
              //     </Tag>
              //   </span>
              // ),
            },
          ]}
          RemoveModelConfig={{
            config: (record) => ({
              uniqueKey: record?.id,
              display: record?.first_name,
              title: "Remove",
            }),
          }}
        />
      </Card>
    </div>
  );
};

export default DonationToSpend;
