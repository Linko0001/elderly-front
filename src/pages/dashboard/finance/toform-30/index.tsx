import { CheckOutlined, UserOutlined } from "@ant-design/icons";
import ProForm, {
  ProFormDatePicker,
  ProFormInstance,
} from "@ant-design/pro-form";
import { useDebounceFn, useRequest } from "ahooks";
import { Avatar, Button, Card, Tag, notification } from "antd";
import None from "assets/icons/report/none.svg";
import Add from "assets/icons/report/Add.svg";
import { ExportButton } from "components/index";
import { ITable } from "components/table";
import InitTableHeader from "components/table-header";
import { useAtom } from "jotai";
import moment from "moment";
import { useEffect, useRef, useState } from "react";
import { IoAddCircleOutline } from "react-icons/io5";
import file from "service/file";
import payment from "service/payment";
import { PaymentInterface } from "service/payment/type";
import { exportFromTable } from "utils/export";
import { atomTransictionAllForm } from "utils/store";
import { CreateService } from "../actions/create";
import { DetailService } from "../actions/detail";

const Form30Page = () => {
  const formRef = useRef<ProFormInstance>();
  const [form, setForm] = useAtom(atomTransictionAllForm);
  const [create, setCreate] = useState<boolean>(false);
  const [search, setSearch] = useState<string>("");

  const list = useRequest(payment.list, {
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
        <ProForm submitter={false} className="flex gap-6" formRef={formRef}>
          <ProFormDatePicker.Month
            name="month"
            placeholder={"Жил сарыг сонгоно уу"}
            fieldProps={{
              size: "large",
              disabledDate: (current) => {
                return current && current > moment().endOf("day");
              },
              onChange: (e: any) => {
                setForm({
                  ...form,
                  // month: e.format("MM"),
                  // year: parseInt(e.format("YYYY")),
                });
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
            Мэдээ оруулсан огноо:
            <span className="text-gray-900">36'3000'00</span>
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
        <ITable<PaymentInterface>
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
                return record?.care_center_elderly?.elderly?.profile
                  ?.physical_path ? (
                  <Avatar
                    shape="circle"
                    size={25}
                    src={file.fileToUrl(
                      record?.care_center_elderly?.elderly?.profile
                        ?.physical_path || "AS"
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
              render: (value, record) => (
                <div className="flex gap-2">
                  <span className="text-sm text-[#475467] font-normal">
                    {record?.care_center_elderly?.elderly?.first_name || "-"}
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
                  {"300,000" || "-"}
                </span>
              ),
            },
            {
              dataIndex: ["elderly", "rd"],
              title: "Төрөл",
              render: (value) => <Tag>Тэтгэмж</Tag>,
            },
            {
              dataIndex: ["elderly", "age"],
              title: "1 сар",
              align: "center",
              width: 65,
              render: () => (
                <CheckOutlined
                  color="red"
                  style={{ color: "#027A48" }}
                  rev={undefined}
                />
              ),
            },
            {
              dataIndex: ["elderly", "gender"],
              title: "2 сар",
              width: 65,
              align: "center",
              render: (_, record) => (
                <CheckOutlined
                  color="red"
                  style={{ color: "#027A48" }}
                  rev={undefined}
                />
              ),
            },
            {
              dataIndex: ["elderly", "education"],
              title: "3 сар",
              align: "center",
              width: 65,
              render: (value) => (
                <CheckOutlined
                  color="red"
                  style={{ color: "#027A48" }}
                  rev={undefined}
                />
              ),
            },
            {
              dataIndex: "movement_type",
              title: "4 сар",
              align: "center",
              width: 65,
              render: (value) => <img src={Add} alt="none" />,
            },
            {
              dataIndex: "unique_number",
              title: "5 сар",
              align: "center",
              width: 65,
              render: (value) => <img src={None} alt="none" />,
            },
            {
              dataIndex: "received_employees",
              title: "6 сар",
              align: "center",
              width: 65,
              render: (value) => <img src={None} alt="none" />,
            },
            {
              dataIndex: "created_at",
              title: "7 сар",
              align: "center",
              width: 65,
              render: (value) => <img src={None} alt="none" />,
            },
            {
              dataIndex: "created_at",
              title: "8 сар",
              align: "center",
              width: 65,
              render: (value) => <img src={None} alt="none" />,
            },
            {
              dataIndex: "created_at",
              title: "9 сар",
              align: "center",
              width: 65,
              render: (value) => <img src={None} alt="none" />,
            },
            {
              dataIndex: "created_at",
              title: "10 сар",
              align: "center",
              width: 65,
              render: (value) => <img src={None} alt="none" />,
            },
            {
              dataIndex: "created_at",
              title: "11 сар",
              align: "center",
              width: 65,
              render: (value) => <img src={None} alt="none" />,
            },
            {
              dataIndex: "created_at",
              title: "12 сар",
              align: "center",
              width: 65,
              render: (value) => <img src={None} alt="none" />,
            },
          ]}
        />
      </Card>
    </div>
  );
};

export default Form30Page;
