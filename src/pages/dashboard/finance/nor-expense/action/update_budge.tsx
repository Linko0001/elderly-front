import { FormListActionType, ProFormInstance } from "@ant-design/pro-form";
import { PageLoading } from "@ant-design/pro-layout";
import { useRequest } from "ahooks";
import { notification } from "antd";
import { IModalForm } from "components/modal";
import dayjs from "dayjs";
import { useEffect, useRef } from "react";
import finance from "service/finance";
import { NormativeBudgesTypeList } from "service/finance/type";
import { ActionComponentProps } from "types";
import { Info } from "./parts/info";

export const UpdateBudget = ({
  onCancel,
  detail,
  onFinish,
  open,
}: ActionComponentProps<NormativeBudgesTypeList>) => {
  const formRef = useRef<ProFormInstance>();
  const actionRef = useRef<FormListActionType<any>>();

  const updateAddBudge = useRequest(finance.updateNorBudget, {
    manual: true,
    onSuccess: () => {
      onFinish && onFinish();
    },
  });

  const getNorBudge = useRequest(finance.getNorBudget, {
    manual: true,
    onError: (err) => {
      notification.error({
        message: err.message,
      });
    },
    onSuccess: (data) => {
      formRef.current?.setFieldsValue({
        ...data,
        amount: data?.budget ?? undefined,
      });
    },
  });

  useEffect(() => {
    if (detail) getNorBudge?.run(detail);
  }, [detail]);

  return (
    <IModalForm
      title="Норматив зардлын төсөв засварлах"
      modalProps={{ maskClosable: false, onCancel: onCancel }}
      okText="Нэмэх"
      cancelText="Буцах"
      width={550}
      onOpenChange={() => formRef.current?.resetFields()}
      formRef={formRef}
      open={open}
      onRequest={async (values) => {
        if (
          !!values &&
          (await updateAddBudge.runAsync(
            {
              ...values,
              year: dayjs().year(),
            },
            detail?.id
          ))
        ) {
          return true;
        }
        return false;
      }}
    >
      {getNorBudge.loading ? (
        <PageLoading />
      ) : (
        <Info actionRef={actionRef} formRef={formRef} disabledOne={true} />
      )}
    </IModalForm>
  );
};
