import { useDebounceFn, useRequest } from "ahooks";
import { Avatar, Card, Tag, notification } from "antd";
import { ExportButton } from "components/index";
import { ITable } from "components/table";
import InitTableHeader from "components/table-header";
import { useAtom } from "jotai";
import moment from "moment";
import { useEffect, useState } from "react";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import file from "service/file";
import finance from "service/finance";
import { CashDonationType, FilterMoneyline } from "service/finance/type";
import { exportFromTable } from "utils/export";
import { moneyFormat } from "utils/index";
import { atomFinanceToDonationMoneyForm } from "utils/store";
import { ApproveDonation } from "../actions/approve";
import { CreateService } from "../actions/create";
import { UpdateService } from "../actions/update";

const MoneyPage = () => {
  const [search, setSearch] = useState<string>("");
  const [form, setForm] = useAtom(atomFinanceToDonationMoneyForm);
  const [create, setCreate] = useState<boolean>(false);
  const [approve, setApprove] = useState<CashDonationType>();

  const list = useRequest(finance.listDonationMoney, {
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
      donation_type: FilterMoneyline.Money,
    });
  };

  useEffect(() => {
    run();
  }, [form]);

  const searchRun = useDebounceFn(list.run, { wait: 1000 });

  return (
    <Card className="custom-ant-card-padding-remove">
      <div className="p-4 pb-0">
        <InitTableHeader
          search={search}
          setSearch={(e) => {
            setSearch(e);
            searchRun.run({
              ...form,
              query: e,
              donation_type: FilterMoneyline.Money,
            });
          }}
          customHeaderTitle="Мөнгөн хандив"
          searchPlaceHolder="Овог, нэр "
          refresh={() =>
            list.run({ ...form, donation_type: FilterMoneyline.Money })
          }
          setCreate={setCreate}
          addButtonName={"Нэмэх"}
          toolbarItems={
            <div className="flex">
              <ExportButton
                onClick={() => {
                  exportFromTable(
                    ["Мөнгөн хандив"],
                    window.document.getElementById("main-table") as HTMLElement,
                    window
                  );
                }}
              />
            </div>
          }
        />
      </div>
      <ITable<CashDonationType>
        scroll={{ x: 1400 }}
        total={list.data?.total}
        loading={list.loading}
        dataSource={list?.data?.items ?? []}
        refresh={(values) =>
          list.run({ ...form, ...values, donation_type: FilterMoneyline.Money })
        }
        form={form}
        setForm={setForm}
        CreateComponent={CreateService}
        UpdateComponent={UpdateService}
        create={create as boolean}
        setCreate={setCreate}
        actionWidth={80}
        customActions={(record) => {
          return (
            <div
              className={`flex items-center cursor-pointer ${
                record?.is_approved ? "hidden" : ""
              }`}
            >
              <IoMdCheckmarkCircleOutline
                size={20}
                className={" text-green-700"}
                onClick={() => setApprove(record)}
              />
            </div>
          );
        }}
        setApproveModal={(record) => {
          setApprove(record);
        }}
        columns={[
          {
            dataIndex: "first_name",
            title: "Хандивлагчийн нэр",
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
            dataIndex: "is_organization",
            title: "Хандивлагчийн төрөл",
            align: "left",
            render: (value) => (
              <span className="text-sm text-[#475467] font-normal flex text-center">
                <Tag
                  color={value ? "green" : "gray"}
                  bordered={false}
                  className="font-normal text-[14px]"
                >
                  {value ? "Байгууллага" : "Хувь хүн"}
                </Tag>
              </span>
            ),
          },
          {
            dataIndex: "is_approved",
            title: "Баталгаажсан эсэх",
            align: "left",
            render: (value) => (
              <span className="text-sm text-[#475467] font-normal flex text-center">
                <Tag
                  color={value ? "green" : "red"}
                  bordered={false}
                  className="font-normal text-[14px]"
                >
                  {value ? "Тийм" : "Үгүй"}
                </Tag>
              </span>
            ),
          },
          {
            dataIndex: "total_amount",
            title: "Хандивын дүн",
            render: (value) => (
              <span className="text-sm text-[#475467] font-normal flex text-center">
                {moneyFormat(Number(value), "mnt") || "-"}
              </span>
            ),
          },
          {
            dataIndex: "email",
            title: "Имэйл",
            render: (value) => (
              <span className="text-sm text-[#475467] font-normal">
                {value || "-"}
              </span>
            ),
          },
          {
            dataIndex: "date",
            title: "Хүлээн авсан огноо",
            align: "center",
            render: (value) => (
              <span className="text-sm text-[#475467] font-normal">
                {moment(value || 0).format("YYYY-MM-DD") || "-"}
              </span>
            ),
          },
          {
            dataIndex: "date",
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
          action: finance.deleteDonatioMoney,
          config: (record) => ({
            uniqueKey: record?.id,
            display: record?.first_name,
            title: "Remove",
          }),
        }}
      />
      <ApproveDonation
        data={approve}
        onCancel={() => setApprove(undefined)}
        onFinish={async () => {
          run();
          setApprove(undefined);
        }}
      />
    </Card>
  );
};

export default MoneyPage;
