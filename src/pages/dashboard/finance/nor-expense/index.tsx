import { ArrowLeftOutlined } from "@ant-design/icons";
import ProForm, {
  ProFormDatePicker,
  ProFormInstance,
} from "@ant-design/pro-form";
import { useDebounceFn, useRequest } from "ahooks";
import { Button, Card, notification } from "antd";
import { ExportButton } from "components/index";
import { ITable } from "components/table";
import InitTableHeader from "components/table-header";
import { useAtom } from "jotai";
import moment from "moment";
import { useEffect, useRef, useState } from "react";
import { AiOutlineMinusCircle } from "react-icons/ai";
import { IoSettingsOutline } from "react-icons/io5";
import finance from "service/finance";
import { NormativeBudgesTypeList } from "service/finance/type";
import { exportFromTable } from "utils/export";
import { moneyFormat } from "utils/index";
import { atomFinanceNormativeInfo } from "utils/store";
import { AddBudget } from "./action/add_budge";
import { UpdateBudget } from "./action/update_budge";
import NormativeExpenseDetail from "./normative_detail";

// Норматив зарцуулалт хуудас
const NormativeExpense = () => {
  const formRef = useRef<ProFormInstance>();
  const [search, setSearch] = useState<string>("");
  const [addBudget, setAddBudget] = useState<boolean>();
  const [updateBudget, setUpdateBudget] = useState<any>();
  const [formInfo, setFormInfo] = useAtom(atomFinanceNormativeInfo);

  const list = useRequest(finance.listNorBudget, {
    manual: true,
    onError: (err) =>
      notification.error({
        message: err.message,
      }),
  });

  const info = useRequest(finance.normative_info, {
    manual: true,
    // onError: (err) =>
    //   notification.error({
    //     message: err.message,
    //   }),
  });

  const run = () => {
    list.run({
      ...formInfo,
      query: search,
    });
    info.run({
      ...formInfo,
    });
  };

  useEffect(() => {
    run();
  }, [formInfo]);

  const searchRun = useDebounceFn(list.run, { wait: 1000 });

  return (
    <div className="flex flex-col gap-4">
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
      <Card className="custom-ant-card-padding-remove">
        <div className="p-4 pb-0">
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
              dataIndex: "budget",
              title: "Батлагдсан төсөв",
              width: 200,
              render: (value) => (
                <span className="text-sm text-[#475467] font-normal flex text-center">
                  {moneyFormat(value as number) + " ₮" || "-"}
                </span>
              ),
            },
            {
              dataIndex: ["elderly", "age"],
              title: "1 сар",
              width: 100,
              render: (value, record) =>
                record?.months && record?.months.length > 0 ? (
                  record?.months[0].amount === 0 ? (
                    <AiOutlineMinusCircle
                      color="gray"
                      size={22}
                      className="flex items-center justify-center"
                    />
                  ) : (
                    moneyFormat(record.months[0].amount) + "₮"
                  )
                ) : (
                  <ArrowLeftOutlined rev={undefined} />
                ),
            },
            {
              dataIndex: ["elderly", "gender"],
              title: "2 сар",
              align: "left",
              render: (value, record) => (
                <div className="flex items-center justify-start">
                  {record?.months && record?.months.length > 1 ? (
                    record?.months[1].amount === 0 ? (
                      <AiOutlineMinusCircle
                        color="gray"
                        size={22}
                        className="flex items-center justify-center"
                      />
                    ) : (
                      moneyFormat(record.months[1].amount) + "₮"
                    )
                  ) : (
                    <ArrowLeftOutlined rev={undefined} />
                  )}
                </div>
              ),
            },
            {
              dataIndex: ["elderly", "education"],
              title: "3 сар",
              align: "left",
              render: (value, record) =>
                record?.months && record?.months.length > 2 ? (
                  record?.months[2].amount === 0 ? (
                    <AiOutlineMinusCircle
                      color="gray"
                      size={22}
                      className="flex items-center justify-center"
                    />
                  ) : (
                    moneyFormat(record.months[2].amount) + "₮"
                  )
                ) : (
                  <ArrowLeftOutlined rev={undefined} />
                ),
            },
            {
              dataIndex: "movement_type",
              title: "4 сар",
              align: "left",
              render: (value, record) =>
                record?.months && record?.months.length > 3 ? (
                  record?.months[3].amount === 0 ? (
                    <AiOutlineMinusCircle
                      color="gray"
                      size={22}
                      className="flex items-center justify-center"
                    />
                  ) : (
                    moneyFormat(record.months[3].amount) + "₮"
                  )
                ) : (
                  <ArrowLeftOutlined rev={undefined} />
                ),
            },
            {
              dataIndex: "unique_number",
              title: "5 сар",
              align: "left",
              render: (value, record) =>
                record?.months && record?.months.length > 4 ? (
                  record?.months[4].amount === 0 ? (
                    <AiOutlineMinusCircle
                      color="gray"
                      size={22}
                      className="flex items-center justify-center"
                    />
                  ) : (
                    moneyFormat(record.months[4].amount) + "₮"
                  )
                ) : (
                  <ArrowLeftOutlined rev={undefined} />
                ),
            },
            {
              dataIndex: "unique_number",
              title: "6 сар",
              align: "left",
              render: (value, record) =>
                record?.months && record?.months.length > 5 ? (
                  record?.months[5].amount === 0 ? (
                    <AiOutlineMinusCircle
                      color="gray"
                      size={22}
                      className="flex items-center justify-center"
                    />
                  ) : (
                    moneyFormat(record.months[5].amount) + "₮"
                  )
                ) : (
                  <ArrowLeftOutlined rev={undefined} />
                ),
            },
            {
              dataIndex: "create",
              title: "7 сар",
              align: "left",
              render: (value, record) =>
                record?.months && record?.months.length > 6 ? (
                  record?.months[6].amount === 0 ? (
                    <AiOutlineMinusCircle
                      color="gray"
                      size={22}
                      className="flex items-center justify-center"
                    />
                  ) : (
                    moneyFormat(record.months[6].amount) + "₮"
                  )
                ) : (
                  <ArrowLeftOutlined rev={undefined} />
                ),
            },
            {
              dataIndex: "sa",
              title: "8 сар",
              align: "left",
              render: (value, record) =>
                record?.months && record?.months.length > 7 ? (
                  record?.months[7].amount === 0 ? (
                    <AiOutlineMinusCircle
                      color="gray"
                      size={22}
                      className="flex items-center justify-center"
                    />
                  ) : (
                    moneyFormat(record.months[7].amount) + "₮"
                  )
                ) : (
                  <ArrowLeftOutlined rev={undefined} />
                ),
            },
            {
              dataIndex: "s",
              title: "9 сар",
              align: "left",
              render: (value, record) =>
                record?.months && record?.months.length > 8 ? (
                  record?.months[8].amount === 0 ? (
                    <AiOutlineMinusCircle
                      color="gray"
                      size={22}
                      className="flex items-center justify-center"
                    />
                  ) : (
                    moneyFormat(record.months[8].amount) + "₮"
                  )
                ) : (
                  <ArrowLeftOutlined rev={undefined} />
                ),
            },
            {
              dataIndex: "as",
              title: "10 сар",
              align: "left",
              render: (value, record) =>
                record?.months && record?.months.length > 9 ? (
                  record?.months[9].amount === 0 ? (
                    <AiOutlineMinusCircle
                      color="gray"
                      size={22}
                      className="flex items-center justify-center"
                    />
                  ) : (
                    moneyFormat(record.months[9].amount) + "₮"
                  )
                ) : (
                  <ArrowLeftOutlined rev={undefined} />
                ),
            },
            {
              dataIndex: "as",
              title: "11 сар",
              align: "left",
              render: (value, record) =>
                record?.months && record?.months.length > 10 ? (
                  record?.months[10].amount === 0 ? (
                    <AiOutlineMinusCircle
                      color="gray"
                      size={22}
                      className="flex items-center justify-center"
                    />
                  ) : (
                    moneyFormat(record.months[10].amount) + "₮"
                  )
                ) : (
                  <ArrowLeftOutlined rev={undefined} />
                ),
            },
            {
              dataIndex: "as",
              title: "12 сар",
              align: "left",
              render: (value, record) =>
                record?.months && record?.months.length > 11 ? (
                  record?.months[11].amount === 0 ? (
                    <AiOutlineMinusCircle
                      color="gray"
                      size={22}
                      className="flex items-center justify-center"
                    />
                  ) : (
                    moneyFormat(record.months[11].amount) + "₮"
                  )
                ) : (
                  <ArrowLeftOutlined rev={undefined} />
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
      </Card>

      <NormativeExpenseDetail />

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
    </div>
  );
};

export default NormativeExpense;
