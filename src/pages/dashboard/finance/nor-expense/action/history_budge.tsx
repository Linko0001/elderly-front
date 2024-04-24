import {
  FormListActionType,
  ModalFormProps,
  ProFormInstance,
} from "@ant-design/pro-form";
import { PageLoading } from "@ant-design/pro-layout";
import { useRequest } from "ahooks";
import { notification } from "antd";
import { IModalForm } from "components/modal";
import { useEffect, useRef } from "react";
import finance from "service/finance";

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
      width={550}
      onOpenChange={() => formRef.current?.resetFields()}
      formRef={formRef}
      open={!!data}
      submitter={false}
    >
      {budgeHistory.loading ? <PageLoading /> : <div>Jijig</div>}
    </IModalForm>
  );
};
