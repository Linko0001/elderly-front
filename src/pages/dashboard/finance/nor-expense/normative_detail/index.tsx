import { useDebounceFn, useRequest } from "ahooks";
import { Card, notification } from "antd";
import { ExportButton } from "components/index";
import { ITable } from "components/table";
import InitTableHeader from "components/table-header";
import { useAtom } from "jotai";
import { useEffect, useState } from "react";
import finance from "service/finance";
import { exportFromTable } from "utils/export";
import { moneyFormat } from "utils/index";
import { atomFinanceNormativeDetail } from "utils/store";
import { CreateService } from "../action/create";
import { UpdateService } from "../action/update";

// Норматив зарцуулалт хуудас
const NormativeExpenseDetail = () => {
  const [search, setSearch] = useState<string>("");
  const [create, setCreate] = useState<boolean>(false);
  const [form, setForm] = useAtom(atomFinanceNormativeDetail);

  const list = useRequest(finance.listNorDetail, {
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
    <Card className="custom-ant-card-padding-remove">
      <div className="p-4 pb-0">
        <InitTableHeader
          search={search}
          setSearch={(e) => {
            setSearch(e);
            searchRun.run({ ...form, query: e });
          }}
          setCreate={setCreate}
          addButtonName="Зардал нэмэх"
          customHeaderTitle="Норматив зардал"
          searchPlaceHolder="Хайх"
          refresh={() => list.run({ ...form })}
          toolbarItems={
            <div className="flex">
              <ExportButton
                onClick={() => {
                  exportFromTable(
                    ["Норматив зардал"],
                    window.document.getElementById("main-table") as HTMLElement,
                    window
                  );
                }}
              />
            </div>
          }
        />
      </div>
      <ITable<any>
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
        UpdateComponent={UpdateService}
        actionWidth={80}
        columns={[
          {
            dataIndex: ["elderly", "family_name"],
            title: "Норматив зардлын төрөл",
            align: "left",
            width: 200,
            render: (value) => (
              <div className="flex gap-2">
                <span className="text-sm text-[#475467] font-normal">
                  {value || "-"}
                </span>
              </div>
            ),
          },
          {
            dataIndex: ["elderly", "rd"],
            title: "Нийт",
            align: "left",
            render: (value) => (
              <span className="text-sm text-[#475467] font-normal flex text-center">
                {/* {{value || "-"} */}
                {/* {moneyFormat(value || 0)} */}
              </span>
            ),
          },
          {
            dataIndex: ["elderly", "age"],
            title: "Тайлбар",
            align: "left",
            render: (value) => (
              <span className="text-sm text-[#475467] font-normal">
                {value || "-"}
              </span>
            ),
          },
          {
            dataIndex: ["elderly", "gender"],
            title: "Бүртгэсэн ажилтан",
            align: "center",
            render: (_, record) => (
              <span className="text-sm text-[#475467] font-normal">
                {record?.elderly?.gender === 0 ? "Эр" : "Эм"}
              </span>
            ),
          },
          {
            dataIndex: ["elderly", "education"],
            title: "Тушаал",
            align: "left",
            render: (value) => (
              <span className="text-sm text-[#475467] font-normal">
                {value || "-"}
              </span>
            ),
          },
          {
            dataIndex: "movement_type",
            title: "Гэрээ",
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
          {
            dataIndex: "unique_number",
            title: "Хурлын тэмдэглэл",
            align: "left",
            render: (value) => (
              <span className="text-sm text-[#475467] font-normal">
                {value || "-"}
              </span>
            ),
          },
          {
            dataIndex: "received_employees",
            title: "Зөвлөмж",
            align: "left",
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
            title: "Бүртгэсэн огноо",
            align: "left",
            // render: (value) => (
            //   <span className="text-sm text-[#475467] font-normal">
            //     {moment(value || 0).format("YYYY-MM-DD HH:mm:ss") || "-"}
            //   </span>
            // ),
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
  );
};

export default NormativeExpenseDetail;
