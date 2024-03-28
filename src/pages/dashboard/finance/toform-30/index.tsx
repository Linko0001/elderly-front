import { useDebounceFn, useRequest } from "ahooks";
import { Avatar, Button, Card, Tag, notification } from "antd";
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
import { atomTransictionAllForm } from "utils/store";
import { getColor } from "..";
import { DetailService } from "../actions/detail";
import { UserOutlined } from "@ant-design/icons";
import { CreateService } from "../actions/create";
import ProForm, {
  ProFormDatePicker,
  ProFormDateYearRangePicker,
} from "@ant-design/pro-form";
import dayjs from "dayjs";
import { IoAddCircleOutline } from "react-icons/io5";

const Form30Page = () => {
  const [form, setForm] = useAtom(atomTransictionAllForm);
  const [create, setCreate] = useState<boolean>(false);
  const [search, setSearch] = useState<string>("");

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
          <ProFormDatePicker.Year
            name="month"
            placeholder={"Жил сарыг сонгоно уу"}
            fieldProps={{
              size: "large",
              disabledDate: (current) => {
                return current && current > moment().endOf("day");
              },
            }}
          />
          <p className="text-gray-500 text-base font-medium mt-2">
            Бүрдүүлэлт: <span className="text-gray-900">36'3000'00</span>
          </p>
          <p className="text-gray-500 text-base font-medium mt-2">
            Зарцуулалт: <span className="text-gray-900">36'3000'00</span>
          </p>
          <p className="text-gray-500 text-base font-medium mt-2">
            Мэдээ оруулсан огноо:
            <span className="text-gray-900">36'3000'00</span>
          </p>
        </ProForm>
        <Button
          className="flex items-center font-medium gap-1 mr-4"
          icon={<IoAddCircleOutline size={20} />}
          type="primary"
          size="large"
        >
          Зарцуулалт бүртгэх
        </Button>
      </div>
      <Card className="custom-ant-card-padding-remove">
        <div className="p-4 pb-0">
          <InitTableHeader
            search={search}
            setSearch={(e) => {
              setSearch(e);
              searchRun.run({ ...form, query: e });
            }}
            customHeaderTitle="Үйлчлүүлэгчдийн тэтгэвэр,тэтгэмжийн 30 хувийн бүрдүүлэлт"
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
                        "Үйлчлүүлэгчдийн тэтгэвэр,тэтгэмжийн 30 хувийн бүрдүүлэлт",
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
        <ITable<TransictiontypeList>
          scroll={{ x: 1400 }}
          total={list.data?.total}
          loading={list.loading}
          dataSource={list?.data?.items ?? []}
          refresh={(values) => list.run({ ...form, ...values })}
          DetailComponent={DetailService}
          form={form}
          hideAction
          setForm={setForm}
          CreateComponent={CreateService}
          create={create as boolean}
          setCreate={setCreate}
          columns={[
            {
              dataIndex: "received_employees",
              title: "",
              align: "center",
              width: 40,
              render: (_, record) => {
                return record?.elderly?.profile?.physical_path ? (
                  <Avatar
                    shape="circle"
                    size={25}
                    src={file.fileToUrl(
                      record?.elderly?.profile?.physical_path || "AS"
                    )}
                  />
                ) : (
                  <Avatar
                    shape="circle"
                    size={25}
                    icon={<UserOutlined rev={undefined} />}
                  />
                );
              },
            },
            {
              dataIndex: ["elderly", "family_name"],
              title: "Үйлчлүүлэгчдийн нэрс",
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
              title: "Нийт төлсөн дүн",
              align: "left",
              render: (value) => (
                <span className="text-sm text-[#475467] font-normal flex text-center">
                  {value || "-"}
                </span>
              ),
            },
            {
              dataIndex: ["elderly", "rd"],
              title: "Нийт төлсөн дүн",
              render: (value) => (
                <span className="text-sm text-[#475467] font-normal flex text-center">
                  {value || "-"}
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
              render: (_, record) => (
                <span className="text-sm text-[#475467] font-normal">
                  {record?.elderly?.gender === 0 ? "Эр" : "Эм"}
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
              dataIndex: "received_employees",
              title: "6 сар",
              align: "left",
              width: 65,
              // render: (value, record) => (
              //   <div className="flex gap-2 items-center">
              //     <Avatar
              //       shape="circle"
              //       size={25}
              //       src={file.fileToUrl(
              //         record?.created_employee?.profile?.physical_path || "AS"
              //       )}
              //     />
              //     <span className="text-sm text-[#475467] font-normal">
              //       {record?.created_employee?.first_name || "-"}
              //     </span>
              //   </div>
              // ),
            },
            {
              dataIndex: "created_at",
              title: "7 сар",
              align: "center",
              width: 65,
              // render: (value) => (
              //   <span className="text-sm text-[#475467] font-normal">
              //     {moment(value || 0).format("YYYY-MM-DD HH:mm:ss") || "-"}
              //   </span>
              // ),
            },
            {
              dataIndex: "created_at",
              title: "8 сар",
              align: "center",
              width: 65,
              // render: (value) => (
              //   <span className="text-sm text-[#475467] font-normal">
              //     {moment(value || 0).format("YYYY-MM-DD HH:mm:ss") || "-"}
              //   </span>
              // ),
            },
            {
              dataIndex: "created_at",
              title: "9 сар",
              align: "center",
              width: 65,
              // render: (value) => (
              //   <span className="text-sm text-[#475467] font-normal">
              //     {moment(value || 0).format("YYYY-MM-DD HH:mm:ss") || "-"}
              //   </span>
              // ),
            },
            {
              dataIndex: "created_at",
              title: "10 сар",
              align: "center",
              width: 65,
              // render: (value) => (
              //   <span className="text-sm text-[#475467] font-normal">
              //     {moment(value || 0).format("YYYY-MM-DD HH:mm:ss") || "-"}
              //   </span>
              // ),
            },
            {
              dataIndex: "created_at",
              title: "11 сар",
              align: "center",
              width: 65,
              // render: (value) => (
              //   <span className="text-sm text-[#475467] font-normal">
              //     {moment(value || 0).format("YYYY-MM-DD HH:mm:ss") || "-"}
              //   </span>
              // ),
            },
            {
              dataIndex: "created_at",
              title: "12 сар",
              align: "center",
              width: 65,
              // render: (value) => (
              //   <span className="text-sm text-[#475467] font-normal">
              //     {moment(value || 0).format("YYYY-MM-DD HH:mm:ss") || "-"}
              //   </span>
              // ),
            },
          ]}
        />
      </Card>
    </div>
  );
};

export default Form30Page;
