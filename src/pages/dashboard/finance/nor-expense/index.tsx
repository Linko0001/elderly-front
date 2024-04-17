import ProForm, {
  ProFormDatePicker,
  ProFormInstance,
} from "@ant-design/pro-form";
import { useDebounceFn, useRequest } from "ahooks";
import { Button, Card, Flex, Tag, notification } from "antd";
import { ExportButton } from "components/index";
import { ITable } from "components/table";
import InitTableHeader from "components/table-header";
import { useAtom } from "jotai";
import moment from "moment";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { IoSettingsOutline } from "react-icons/io5";
import finance from "service/finance";
import { NormativeBudgesTypeList } from "service/finance/type";
import { exportFromTable } from "utils/export";
import { moneyFormat } from "utils/index";
import { atomFinanceNormativeInfo } from "utils/store";
import { AddBudget } from "./action/add_budge";
import { CreateDetailNormative } from "./action/create_detail";
import { UpdateBudget } from "./action/update_budge";
import { CustomRenderer } from "./component/custom_column";
import NormativeExpenseDetail from "./normative_detail";
import { PageLoading } from "@ant-design/pro-layout";
import { PageCard } from "components/card";

// Норматив зарцуулалт хуудас
const NormativeExpense = () => {
  const formRef = useRef<ProFormInstance>();
  const [search, setSearch] = useState<string>("");
  const [addBudget, setAddBudget] = useState<boolean>();
  const [updateBudget, setUpdateBudget] = useState<any>();
  const [formInfo, setFormInfo] = useAtom(atomFinanceNormativeInfo);
  const [addDetail, setAddDetail] = useState<NormativeBudgesTypeList>();
  const [refresh, setRefresh] = useState<boolean>(false);

  const list = useRequest(finance.listNorBudget, {
    manual: true,
    onError: (err) =>
      notification.error({
        message: err.message,
      }),
  });
  const info = useRequest(finance.normative_info, {
    manual: true,
  });

  const run = useCallback(() => {
    list.run({
      ...formInfo,
      query: search,
    });
    info.run({
      ...formInfo,
    });
  }, [formInfo]);

  useEffect(() => {
    run();
  }, [run, formInfo]);

  const searchRun = useDebounceFn(list.run, { wait: 1000 });

  return (
    <div className="flex flex-col gap-4">
      {info.loading ? (
        <PageLoading />
      ) : (
        <>
          <div className="my-3 custom-ant-card-padding-remove pt-6 pl-6 bg-[#fff] rounded-lg">
            <div className="md:flex gap-6 justify-between grid col-cols-2">
              <ProForm
                submitter={false}
                className="md:flex gap-6 col-span-1"
                formRef={formRef}
              >
                <ProFormDatePicker.Month
                  name="month"
                  placeholder={"Жил сарыг сонгоно уу"}
                  fieldProps={{
                    size: "large",
                    disabledDate: (current) => {
                      return current && current > moment().endOf("day");
                    },
                    onChange: (e: any) => {
                      setFormInfo({
                        ...formInfo,
                        // month: e.format("MM"),
                        year: parseInt(e.format("YYYY")),
                      });
                    },
                  }}
                  initialValue={moment().toDate()}
                />
                <p className="text-gray-500 text-base font-medium mt-2">
                  Жилийн батлагдсан төсөв:
                  <span className="text-gray-900">
                    {moneyFormat(info?.data?.year_budget, "mnt") || 0}
                  </span>
                </p>
                <p className="text-gray-500 text-base font-medium mt-2">
                  Норматив зардал:
                  <span className="text-gray-900">
                    {moneyFormat(info?.data?.expense, "mnt") || 0}
                  </span>
                </p>
                <p className="text-gray-500 text-base font-medium mt-2">
                  Сүүлд шинэчилсэн:
                  <span className="text-gray-900">
                    {moment(info?.data?.update_at).format("YYYY-MM-DD")}
                  </span>
                </p>
              </ProForm>
              {info.data?.year_budget ? (
                <Button
                  className="md:flex items-center font-medium gap-1 mr-4 col-span-1"
                  icon={<IoSettingsOutline size={20} />}
                  type="primary"
                  size="large"
                  onClick={() => setUpdateBudget(info && info?.data?.id)}
                >
                  Төсөв засах
                </Button>
              ) : (
                <Button
                  className="md:flex items-center font-medium gap-1 mr-4 col-span-1"
                  icon={<IoSettingsOutline size={20} />}
                  type="primary"
                  size="large"
                  onClick={() => setAddBudget(true)}
                >
                  Төсөв нэмэх
                </Button>
              )}
            </div>
          </div>
          <PageCard xR>
            <div className="px-2 py-0">
              <InitTableHeader
                search={search}
                setSearch={(e) => {
                  setSearch(e);
                  searchRun.run({ ...formInfo, query: e });
                }}
                customHeaderTitle="Норматив зардал"
                searchPlaceHolder="Хайх"
                hideCreate
                refresh={() => list.run({ ...formInfo })}
                toolbarItems={
                  <div className="flex">
                    <ExportButton
                      onClick={() => {
                        exportFromTable(
                          ["Норматив зардал"],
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
            <ITable<NormativeBudgesTypeList>
              scroll={{ x: 2000 }}
              total={list.data?.length || 0}
              loading={list.loading}
              dataSource={list?.data || []}
              refresh={(values) => list.run({ ...formInfo, ...values })}
              form={formInfo}
              setForm={setFormInfo}
              hideAction
              columns={[
                {
                  dataIndex: "name",
                  title: "Нэр",
                  align: "left",
                  width: 250,
                  render: (value) => (
                    <div className="flex gap-2">
                      <span className="text-sm text-[#475467] font-normal">
                        {value || "-"}
                      </span>
                    </div>
                  ),
                },
                {
                  dataIndex: "budget",
                  title: "Батлагдсан төсөв",
                  align: "center",
                  width: 150,
                  render: (value) => (
                    <span className="text-sm text-[#475467] font-normal flex text-center justify-center">
                      {moneyFormat(value as number) + " ₮" || "-"}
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
                        {(
                          100 -
                          (record.remaining * 100) / record.budget
                        ).toFixed(3)}
                        %
                      </Tag>
                    </Flex>
                  ),
                },
                {
                  dataIndex: ["elderly", "age"],
                  title: "1 сар",
                  width: 100,
                  align: "center",
                  render: (value, record) => (
                    <Flex align="center" justify="center">
                      <CustomRenderer record={record} monthNumber={1} />
                    </Flex>
                  ),
                },
                {
                  dataIndex: ["elderly", "gender"],
                  title: "2 сар",
                  width: 100,
                  align: "center",
                  render: (value, record) => (
                    <Flex align="center" justify="center">
                      <CustomRenderer record={record} monthNumber={1} />
                    </Flex>
                  ),
                },
                {
                  dataIndex: ["elderly", "education"],
                  title: "3 сар",
                  width: 100,
                  align: "center",
                  render: (value, record) => (
                    <Flex align="center" justify="center">
                      <CustomRenderer record={record} monthNumber={2} />
                    </Flex>
                  ),
                },
                {
                  dataIndex: "movement_type",
                  title: "4 сар",
                  width: 100,
                  align: "center",
                  render: (value, record) => (
                    <Flex align="center" justify="center">
                      <CustomRenderer
                        record={record}
                        monthNumber={3}
                        setAddDetail={setAddDetail}
                      />
                    </Flex>
                  ),
                },
                {
                  dataIndex: "unique_number",
                  title: "5 сар",
                  width: 100,
                  align: "center",
                  render: (value, record) => (
                    <Flex align="center" justify="center">
                      <CustomRenderer record={record} monthNumber={4} />
                    </Flex>
                  ),
                },
                {
                  dataIndex: "unique_number",
                  title: "6 сар",
                  width: 100,
                  align: "center",
                  render: (value, record) => (
                    <Flex align="center" justify="center">
                      <CustomRenderer record={record} monthNumber={5} />
                    </Flex>
                  ),
                },
                {
                  dataIndex: "create",
                  title: "7 сар",
                  width: 100,
                  align: "center",
                  render: (value, record) => (
                    <Flex align="center" justify="center">
                      <CustomRenderer record={record} monthNumber={6} />
                    </Flex>
                  ),
                },
                {
                  dataIndex: "sa",
                  title: "8 сар",
                  width: 100,
                  align: "center",
                  render: (value, record) => (
                    <Flex align="center" justify="center">
                      <CustomRenderer record={record} monthNumber={7} />
                    </Flex>
                  ),
                },
                {
                  dataIndex: "s",
                  title: "9 сар",
                  width: 100,
                  align: "center",
                  render: (value, record) => (
                    <Flex align="center" justify="center">
                      <CustomRenderer record={record} monthNumber={8} />
                    </Flex>
                  ),
                },
                {
                  dataIndex: "as",
                  title: "10 сар",
                  width: 100,
                  align: "center",
                  render: (value, record) => (
                    <Flex align="center" justify="center">
                      <CustomRenderer record={record} monthNumber={9} />
                    </Flex>
                  ),
                },
                {
                  dataIndex: "as",
                  title: "11 сар",
                  width: 100,
                  align: "center",
                  render: (value, record) => (
                    <Flex align="center" justify="center">
                      <CustomRenderer record={record} monthNumber={10} />
                    </Flex>
                  ),
                },
                {
                  dataIndex: "as",
                  title: "12 сар",
                  width: 100,
                  align: "center",
                  render: (value, record) => (
                    <Flex align="center" justify="center">
                      <CustomRenderer record={record} monthNumber={11} />
                    </Flex>
                  ),
                },
                {
                  dataIndex: "remaining",
                  title: "Үлдэгдэл",
                  align: "center",
                  width: 150,
                  render: (value) => (
                    <span className="text-base text-[#475467] font-medium">
                      {moneyFormat(value as number, "mnt") || 0}
                    </span>
                  ),
                },
              ]}
            />
          </PageCard>

          <NormativeExpenseDetail
            refresh={refresh}
            setRefresh={setRefresh}
            normativeTypes={list.data || []}
            parentRun={run}
          />

          <AddBudget
            data={addBudget}
            onCancel={() => setAddBudget(false)}
            onFinish={async () => {
              run();
              setAddBudget(false);
            }}
          />
          {updateBudget ? (
            <UpdateBudget
              data={updateBudget}
              onCancel={() => setUpdateBudget(undefined)}
              onFinish={async () => {
                run();
                setUpdateBudget(undefined);
              }}
            />
          ) : (
            ""
          )}
          {addDetail ? (
            <CreateDetailNormative
              data={addDetail}
              onCancel={() => setAddDetail(undefined)}
              onFinish={async () => {
                run();
                setRefresh(!refresh);
                setAddDetail(undefined);
              }}
            />
          ) : (
            ""
          )}
        </>
      )}
    </div>
  );
};

export default NormativeExpense;
