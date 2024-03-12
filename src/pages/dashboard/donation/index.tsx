import { useRequest } from "ahooks";
import { Card, notification } from "antd";
import { ExportButton, FilterForm, ITable } from "components/index";
import InitTableHeader from "components/table-header";
import { useAtom } from "jotai";
import { FC, useEffect, useState } from "react";
import donation from "service/donation";
import { DonationListType } from "service/donation/types";
import { exportFromTable } from "utils/export";
import { moneyFormat } from "utils/index";
import { atomWorkersForm } from "../../../utils/store";
import { CreateService } from "./actons/create";
import { UpdateService } from "./actons/update";

const DonationPage: FC = () => {
  const [form, setForm] = useAtom(atomWorkersForm);
  const [create, setCreate] = useState<boolean>(false);

  const list = useRequest(donation.getDonation, {
    manual: true,
    onError: (err) =>
      notification.error({
        message: err.message,
      }),
  });

  useEffect(() => {
    run();
  }, [form]);

  const run = (values?: any) => {
    list.run({
      ...form,
      ...values,
    });
  };

  return (
    <div className="flex flex-col gap-4">
      <FilterForm
        initialValues={{
          ...form,
        }}
        setselecteddate={setForm}
      />
      <Card className="custom-ant-card-padding-remove">
        <div className="p-4 pb-0">
          <InitTableHeader
            addButtonName="Нэмэх"
            customHeaderTitle="Хандивийн жагсаалт"
            searchPlaceHolder="Овог, нэр , регистрийн дугаар "
            setCreate={setCreate}
            refresh={() => list.run({ ...form })}
            toolbarItems={
              <div className="flex">
                <ExportButton
                  onClick={() => {
                    exportFromTable(
                      ["Ажилчдын жагсаалт"],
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
        <ITable<DonationListType>
          total={list.data?.total}
          loading={list.loading}
          dataSource={list?.data?.items ?? []}
          refresh={(values) => list.run({ ...form, ...values })}
          scroll={{ x: 1300 }}
          UpdateComponent={UpdateService}
          form={form}
          setForm={setForm}
          actionWidth={100}
          columns={[
            {
              dataIndex: "first_name",
              title: "Хандивлагчийн нэр",
              align: "left",
              render: (value) => (
                <div className="flex gap-2">
                  <span className="text-xs text-[#475467] font-normal">
                    {value || "-"}
                  </span>
                </div>
              ),
            },
            {
              dataIndex: "phone_number",
              title: "Хандивлагчийн утасны дугаар",
              align: "left",
              render: (value) => (
                <div className="flex gap-2">
                  <span className="text-xs text-[#475467] font-normal">
                    {value || "-"}
                  </span>
                </div>
              ),
            },
            {
              dataIndex: "total_amount",
              title: "Үнийн дүн",
              align: "left",
              render: (value) => (
                <span className="text-xs text-[#475467] font-normal flex text-center">
                  {moneyFormat(Number(value)) + " ₮" || "-"}
                </span>
              ),
            },
            {
              dataIndex: "description",
              title: "Тайлбар",
              render: (value) => (
                <span className="text-xs text-[#475467] font-normal flex text-center">
                  {value || "-"}
                </span>
              ),
            },
          ]}
          CreateComponent={CreateService}
          create={create as boolean}
          setCreate={setCreate}
          RemoveModelConfig={{
            action: donation.deleteDonation,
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

export default DonationPage;
