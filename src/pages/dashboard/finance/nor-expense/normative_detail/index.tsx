import { useDebounceFn, useRequest } from "ahooks";
import { Avatar, Card, notification } from "antd";
import { ExportButton } from "components/index";
import { ITable } from "components/table";
import InitTableHeader from "components/table-header";
import { useAtom } from "jotai";
import moment from "moment";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import file from "service/file";
import finance from "service/finance";
import {
  NormativeDetailList,
  NormativeTypeArrayOptions,
} from "service/finance/type";
import { exportFromTable } from "utils/export";
import { moneyFormat } from "utils/index";
import { atomFinanceNormativeInfo } from "utils/store";
import { CreateService } from "./action/create";
import { UpdateService } from "./action/update";

// Норматив зарцуулалт хуудас
const NormativeExpenseDetail = ({
  refresh,
  setRefresh,
  parentRun,
}: {
  refresh: boolean;
  parentRun: () => void;
  setRefresh?: (record: any) => void;
}) => {
  const [search, setSearch] = useState<string>("");
  const [create, setCreate] = useState<boolean>(false);
  const [form, setForm] = useAtom(atomFinanceNormativeInfo);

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
  }, [form, refresh]);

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
          customHeaderTitle="Норматив зардалын дэлгэрэнгүй"
          searchPlaceHolder="Хайх"
          refresh={() => list.run({ ...form })}
          toolbarItems={
            <div className="flex">
              <ExportButton
                onClick={() => {
                  exportFromTable(
                    ["Норматив зардалын дэлгэрэнгүй"],
                    window.document.getElementById("main-table") as HTMLElement,
                    window
                  );
                }}
              />
            </div>
          }
        />
      </div>
      <ITable<NormativeDetailList>
        scroll={{ x: 1400 }}
        total={list.data?.total}
        loading={list.loading}
        dataSource={list?.data?.items ?? []}
        refresh={(values) => {
          list.run({ ...form, ...values });
          parentRun();
        }}
        form={form}
        setForm={setForm}
        CreateComponent={CreateService}
        create={create as boolean}
        setCreate={setCreate}
        UpdateComponent={UpdateService}
        actionWidth={80}
        columns={[
          {
            dataIndex: "normative_type",
            title: "Норматив зардлын төрөл",
            align: "left",
            width: 200,
            render: (value) => (
              <div className="flex gap-2">
                <span className="text-sm text-[#475467] font-normal">
                  {NormativeTypeArrayOptions.find((el) => el.value === value)
                    ?.label || "-"}
                </span>
              </div>
            ),
          },
          {
            dataIndex: "amount",
            title: "Нийт",
            align: "left",
            render: (value) => (
              <span className="text-sm text-[#475467] font-normal flex text-center">
                {moneyFormat((value as number) || 0) + "₮"}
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
            dataIndex: "order_files",
            title: "Тушаал",
            align: "center",
            render: (_, record) => (
              <span className="text-sm text-[#475467] font-normal">
                <ul>
                  {record?.order_files
                    ? record?.order_files?.map((noteFile, index) => {
                        return (
                          <Link
                            to={file.fileToUrl(noteFile?.physical_path)}
                            className="cursor-pointer  text-gray-700"
                            target="blank"
                            download
                          >
                            <li> {noteFile?.original_name}</li>
                          </Link>
                        );
                      })
                    : "-"}
                </ul>
              </span>
            ),
          },
          {
            dataIndex: "contract_files",
            title: "Гэрээ",
            align: "center",
            render: (_, record) => (
              <span className="text-sm text-[#475467] font-normal">
                <ul>
                  {record?.contract_files
                    ? record?.contract_files?.map((noteFile, index) => {
                        return (
                          <Link
                            to={file.fileToUrl(noteFile?.physical_path)}
                            className="cursor-pointer  text-gray-700"
                            target="blank"
                            download
                          >
                            <li>{noteFile?.original_name}</li>
                          </Link>
                        );
                      })
                    : "-"}
                </ul>
              </span>
            ),
          },
          {
            dataIndex: "meeting_note_files",
            title: "Хурлын тэмдэглэл",
            align: "center",
            render: (_, record) => (
              <span className="text-sm text-[#475467] font-normal">
                <ul>
                  {record?.meeting_note_files
                    ? record?.meeting_note_files?.map((noteFile, index) => {
                        return (
                          <Link
                            to={file.fileToUrl(noteFile?.physical_path)}
                            className="cursor-pointer  text-gray-700"
                            target="blank"
                            download
                          >
                            <li>{noteFile?.original_name}</li>
                          </Link>
                        );
                      })
                    : "-"}
                </ul>
              </span>
            ),
          },
          {
            dataIndex: "advice_files",
            title: "Зөвлөмж",
            align: "center",
            render: (_, record) => (
              <span className="text-sm text-[#475467] font-normal">
                <ul>
                  {record?.advice_files
                    ? record?.advice_files?.map((noteFile, index) => {
                        return (
                          <Link
                            to={file.fileToUrl(noteFile?.physical_path)}
                            className="cursor-pointer  text-gray-700"
                            target="blank"
                            download
                          >
                            <li>{noteFile?.original_name}</li>
                          </Link>
                        );
                      })
                    : "-"}
                </ul>
              </span>
            ),
          },
          {
            dataIndex: "created_at",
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
          action: finance.deleteNorDetail,
          config: (record) => ({
            uniqueKey: record?.id,
            display: record?.amount,
            title: "Remove",
          }),
        }}
      />
    </Card>
  );
};

export default NormativeExpenseDetail;
