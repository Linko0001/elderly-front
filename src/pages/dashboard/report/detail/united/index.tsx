import {
  CheckCircleOutlined,
  SaveOutlined,
  SendOutlined,
} from "@ant-design/icons";
import { useRequest } from "ahooks";
import { Alert, Button, Flex, notification } from "antd";
import { PageCard } from "components/card";
import { ITable } from "components/table";
import { useAtom } from "jotai";
import { useEffect, useState } from "react";
import reportDetail from "service/report-detail";
import { ReportUniteNumberInterface } from "service/report-detail/type";
import { reportDetailForm } from "../../store";
import { moneyFormat } from "utils/index";

const moneyField = () => {
  return () => ({
    size: "small",
    formatter: (value: any) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ","),
    addonBefore: "₮",
  });
};

const numberField = () => {
  return () => ({
    size: "small",
  });
};

export const UnitedList = () => {
  const [form] = useAtom(reportDetailForm);
  const [editableKeys, setEditableRowKeys] = useState<React.Key>();
  const [data, setData] = useState<ReportUniteNumberInterface[]>([]);
  const getUniteReport = useRequest(reportDetail.getUniteReportDetail, {
    manual: true,
    onSuccess: (data) => {
      setData(data?.numbers || []);
    },
  });

  const update = useRequest(
    async (value) => {
      const res = await reportDetail.updateUniteReportDetail(value);
      return new Promise((resolve) => setTimeout(() => resolve(res), 3000));
    },
    {
      manual: true,
      debounceWait: 500,
      onError: (err) => notification.error({ message: err.message }),
    }
  );

  useEffect(() => {
    getUniteReport.run({
      ...form,
      is_first: form.isFirst,
      report_plan_id: form.plan?.report_plan_id,
    });
  }, [form]);

  return (
    <PageCard
      className="mt-6"
      title={form.plan?.report_plan?.name}
      extra={
        <Flex align="center" gap={12} className="my-[20px]">
          <Button
            type="primary"
            size="large"
            loading={update.loading}
            icon={<SaveOutlined rev={undefined} />}
            onClick={() =>
              update.run({
                report_plan_id: form.plan?.report_plan_id,
                numbers: data,
                year: form.year,
              })
            }
          >
            Хадгалах
          </Button>
        </Flex>
      }
    >
      <Alert
        message={
          <div className=" text-success-700 text-sm  flex items-center gap-2">
            <CheckCircleOutlined rev={undefined} className="text-[20px]" />
            <span className=" font-semibold">Балансын шалгалт</span>
          </div>
        }
        description={
          <span className="text-success-700 ml-[28px]">
            багана(1)=багана(5+9), багана(2)=багана(6+10),
            багана(3)=багана(7+11), багана(4)=багана(8+12)
          </span>
        }
        type="success"
        className="bg-success-25 border-success-300  rounded-xl p-4"
      />
      <ITable<ReportUniteNumberInterface>
        hideAction
        bordered
        dataSource={data || []}
        headerTitle={
          <div className="text-xs text-gray-400">
            {update.loading
              ? ` Хадгалж байна...`
              : "Таны сүүлийн өөрчлөлтийг амжилттай хадгаллаа."}
          </div>
        }
        editable={{
          onValuesChange: async (record, dataSource) => {
            const item = data.find((item) => item.id === record.id);
            if (item) {
              const index = data.indexOf(item);
              data[index] = { ...item, ...record };
              setData([...data]);
              update.run({
                report_plan_id: form.plan?.report_plan_id,
                numbers: data,
                year: form.year,
              });
            }
          },
          editableKeys: editableKeys ? [editableKeys] : [],
          actionRender: (row, config, defaultDom) => {
            return [defaultDom.save, defaultDom.cancel];
          },
        }}
        hidePagination
        rowClassName={() => "editable-row"}
        onRow={(record) => {
          return {
            onDoubleClick: () => {
              setEditableRowKeys(record.id);
            },
            className: "cursor-pointer",
          };
        }}
        columns={[
          {
            title: "Төрөлжсөн асрамжийн үйлчилгээ",
            children: [
              {
                title: "Насны бүлэг",
                valueType: "text",
                dataIndex: "category_name",
                editable: () => false,
              },
              {
                title: "Хамрагдсан иргэн",
                dataIndex: ["service", "count"],
                valueType: "digit",
                fieldProps: numberField(),
              },
              {
                title: <div className="h-[20px]" />,
                children: [
                  {
                    title: "Эмэгтэй",
                    dataIndex: ["service", "count_female"],
                    valueType: "digit",
                    fieldProps: numberField(),
                  },
                ],
              },
              {
                title: "Зарцуулсан зардал мян.төг",
                dataIndex: ["service", "amount"],
                valueType: "money",
                fieldProps: moneyField(),
                render: (_, record) =>
                  moneyFormat(record.service.amount, "mnt"),
              },
              {
                title: <div className="h-[20px]" />,
                children: [
                  {
                    title: "Эмэгтэй",
                    dataIndex: ["service", "amount_female"],
                    valueType: "money",
                    fieldProps: moneyField(),
                    render: (_, record) =>
                      moneyFormat(record.service.amount_female, "mnt"),
                  },
                ],
              },
            ],
          },
          {
            title: "Ахмад настан",
            dataIndex: "elderly",
            children: [
              {
                title: "Хамрагдсан иргэн",
                dataIndex: ["elderly", "count"],
                valueType: "digit",
                fieldProps: numberField(),
              },
              {
                title: <div className="h-[20px]" />,
                children: [
                  {
                    title: "Эмэгтэй",
                    dataIndex: ["elderly", "count_female"],
                    valueType: "digit",
                    fieldProps: numberField(),
                  },
                ],
              },
              {
                title: "Зарцуулсан зардал мян.төг",
                dataIndex: ["elderly", "amount"],
                valueType: "money",
                fieldProps: moneyField(),
                render: (_, record) =>
                  moneyFormat(record.elderly.amount, "mnt"),
              },
              {
                title: <div className="h-[20px]" />,
                children: [
                  {
                    title: "Эмэгтэй",
                    dataIndex: ["elderly", "amount_female"],
                    valueType: "money",

                    fieldProps: moneyField(),
                    render: (_, record) =>
                      moneyFormat(record.elderly.amount_female, "mnt"),
                  },
                ],
              },
            ],
          },
          {
            title: "Хөгжлийн бэрхшээлтэй иргэн",
            dataIndex: "disability",
            children: [
              {
                title: "Хамрагдсан иргэн",
                dataIndex: ["disability", "count"],
                valueType: "digit",

                fieldProps: numberField(),
              },
              {
                title: <div className="h-[20px]" />,
                children: [
                  {
                    title: "Эмэгтэй",
                    dataIndex: ["disability", "count_female"],
                    valueType: "digit",
                    fieldProps: numberField(),
                  },
                ],
              },
              {
                title: "Зарцуулсан зардал мян.төг",
                dataIndex: ["disability", "amount"],
                valueType: "money",
                fieldProps: moneyField(),
                render: (_, record) =>
                  moneyFormat(record.disability.amount, "mnt"),
              },
              {
                title: <div className="h-[20px]" />,
                children: [
                  {
                    title: "Эмэгтэй",
                    dataIndex: ["disability", "amount_female"],
                    valueType: "money",
                    fieldProps: moneyField(),
                    render: (_, record) =>
                      moneyFormat(record.disability.amount_female, "mnt"),
                  },
                ],
              },
            ],
          },
        ]}
      />
    </PageCard>
  );
};
