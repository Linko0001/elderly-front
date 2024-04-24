import {
  FormListActionType,
  ModalFormProps,
  ProFormInstance,
} from "@ant-design/pro-form";
import { PageLoading } from "@ant-design/pro-layout";
import { useRequest } from "ahooks";
import { Col, Row, notification } from "antd";
import { IModalForm } from "components/modal";
import dayjs from "dayjs";
import { useEffect, useRef } from "react";
import finance from "service/finance";
import { moneyFormat } from "utils/index";

type PropsCancel = ModalFormProps & {
  onCancel: () => void;
  id?: any;
  data?: number;
  onFinish?: () => void;
};

export const HistoryBudget = ({
  onCancel,
  data,
  onFinish,
  id,
  ...rest
}: PropsCancel) => {
  const formRef = useRef<ProFormInstance>();
  const budgeHistory = useRequest(finance.getBudgetHistory, {
    manual: true,
    onError: (err) => {
      notification.error({
        message: err.message,
      }),
        onFinish && onFinish();
    },
  });

  useEffect(() => {
    budgeHistory?.run(data);
  }, [data]);

  return (
    <IModalForm
      {...rest}
      title="Зардлын төсвийн түүх"
      modalProps={{ onCancel: onCancel }}
      width={800}
      onOpenChange={() => formRef.current?.resetFields()}
      formRef={formRef}
      open={!!data}
      submitter={false}
    >
      {budgeHistory.loading ? (
        <PageLoading />
      ) : (
        <div className="ml-14">
          <Row gutter={[24, 24]}>
            <Col span={8}>Батлагдсан төсөв</Col>
            <Col span={8}>Тайлбар</Col>
            <Col span={7} className="flex ">
              Шинэчилсэн
            </Col>
          </Row>
          {budgeHistory.data?.map((item, index) => {
            return (
              <Row
                gutter={[24, 24]}
                key={index}
                className="mt-2 text-gray-700 text-base"
              >
                <Col span={8} className="text-gray-700 text-base">
                  {moneyFormat(item?.budget, "mnt")}
                </Col>
                <Col span={8} className="text-gray-700 text-base">
                  {item?.description}
                </Col>
                <Col span={8} className="text-gray-700 text-base ">
                  {dayjs(item?.created_at).format("YYYY/MM/DD HH:mm ")}
                </Col>
              </Row>
            );
          }) ?? null}
        </div>
      )}
    </IModalForm>
  );
};
