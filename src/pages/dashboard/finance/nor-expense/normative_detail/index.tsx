import { useDebounceFn, useRequest } from "ahooks";
import { Card, Flex, Tag, notification } from "antd";
import { ExportButton } from "components/index";
import { Profile } from "components/profile";
import { ITable } from "components/table";
import InitTableHeader from "components/table-header";
import { useAtom } from "jotai";
import moment from "moment";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import file from "service/file";
import finance from "service/finance";
import {
  NormativeBudgesTypeList,
  NormativeDetailList,
  NormativeTypeArrayOptions,
} from "service/finance/type";
import { exportFromTable } from "utils/export";
import { moneyFormat } from "utils/index";
import { atomFinanceNormativeInfo } from "utils/store";
import { CreateService } from "./action/create";
import { UpdateService } from "./action/update";
import { LinkOutlined } from "@ant-design/icons";
import { PageCard } from "components/card";

// Норматив зарцуулалт хуудас
const NormativeExpenseDetail = ({
  normativeTypes,
  refresh,
  setRefresh,
  parentRun,
}: {
  normativeTypes: NormativeBudgesTypeList[];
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

  const findBudgePercent = (amount: number, normative_type: number) => {
    const budget =
      normativeTypes.find((x) => x.normative_type === normative_type)?.budget ||
      0;
    return ((amount * 100) / budget).toFixed(3);
  };

  return (
    <PageCard xR>
      <div className="px-2 py-0">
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
            align: "center",
            width: 150,
            render: (value) => (
              <span className="text-sm text-[#475467] font-normal flex text-center justify-center">
                {moneyFormat((value as number) || 0) + "₮"}
              </span>
            ),
          },
          {
            dataIndex: "s",
            title: "Зарцуулсан хувь",
            align: "center",
            width: 100,
            render: (value, record) => (
              <Flex align="center" justify="center">
                <Tag bordered={false}>
                  {findBudgePercent(record.amount, record.normative_type)}%
                </Tag>
              </Flex>
            ),
          },
          {
            dataIndex: "description",
            title: "Тайлбар",
            align: "left",
            width: 120,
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
            width: 150,
            render: (_, record) => <Profile user={record?.created_employee} />,
          },
          {
            dataIndex: "order_files",
            title: "Тушаал",
            width: 100,
            align: "center",
            render: (_, record) => (
              <span className="text-sm text-[#475467] font-normal">
                <ul>
                  {record?.order_files.length > 0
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
            width: 100,
            align: "center",
            render: (_, record) => (
              <span className="text-sm text-[#475467] font-normal">
                <ul>
                  {record?.contract_files.length > 0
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
            width: 100,
            align: "center",
            render: (_, record) => (
              <span className="text-sm text-[#475467] font-normal">
                <ul>
                  {record?.meeting_note_files.length > 0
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
            width: 100,
            align: "center",
            render: (_, record) => (
              <span className="text-sm text-[#475467] font-normal">
                <ul>
                  {record?.advice_files.length > 0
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
            width: 120,
            align: "left",
            render: (value) => (
              <span className="text-sm text-[#475467] font-normal">
                {moment(value || 0).format("YYYY-MM-DD") || "-"}
              </span>
            ),
          },
          {
            dataIndex: "tenger_gov_mn",
            title: "Tender.gov.mn",
            width: 120,
            align: "left",
            render: (value, record) =>
              record.tender_gov_mn ? (
                <Link to={record.tender_gov_mn || ""}>
                  <Flex
                    justify="left"
                    align="center"
                    gap={5}
                    className="underline"
                  >
                    <LinkOutlined rev={undefined} />
                    <span>Холбоос</span>
                  </Flex>
                </Link>
              ) : (
                "-"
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
    </PageCard>
  );
};

export default NormativeExpenseDetail;
