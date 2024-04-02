import { PlusOutlined } from "@ant-design/icons";
import {
  FormListActionType,
  ModalFormProps,
  ProFormDigit,
  ProFormInstance,
  ProFormList,
  ProFormText,
} from "@ant-design/pro-form";
import { useRequest } from "ahooks";
import { Button, Card, Col, Row, notification } from "antd";
import { DeleteButton } from "components/index";
import { IModalForm } from "components/modal";
import { FORM_ITEM_RULE } from "config";
import dayjs from "dayjs";
import { useRef } from "react";
import { TbExclamationMark } from "react-icons/tb";
import finance from "service/finance";
import { moneyFormat } from "utils/index";

type PropsCancel = ModalFormProps & {
  onCancel: () => void;
  data?: boolean;
  onFinish?: () => void;
};

export const AddBudget = ({
  onCancel,
  data,
  onFinish,
  ...rest
}: PropsCancel) => {
  const formRef = useRef<ProFormInstance>();
  const actionRef = useRef<FormListActionType<any>>();

  const createAddBudge = useRequest(finance.CreateNorBudget, {
    manual: true,
    onSuccess: () => {
      onFinish && onFinish();
    },

    onError: (err) => {
      onFinish && onFinish();
    },
  });

  return (
    <IModalForm
      {...rest}
      title="Норматив зардлын төсөв бүртгэх"
      modalProps={{ onCancel: onCancel }}
      okText="Нэмэх"
      cancelText="Буцах"
      width={550}
      onOpenChange={() => formRef.current?.resetFields()}
      formRef={formRef}
      open={!!data}
      onRequest={async (values) => {
        if (
          !!values &&
          (await createAddBudge.runAsync({
            ...values,
            year: dayjs().year(),
          }))
        ) {
          return true;
        }
        return false;
      }}
    >
      <div className="mt-6">
        <Row gutter={[24, 24]}>
          <Col span={12}>
            <ProFormDigit
              name="budget"
              placeholder="1,000,000,000"
              label={"Жилийн батлагдсан төсөв"}
              fieldProps={{
                addonAfter: "₮",
              }}
              convertValue={(value) => moneyFormat(value)}
              rules={FORM_ITEM_RULE()}
            />
          </Col>
        </Row>
        <Row gutter={[24, 24]}>
          <ProFormList
            name={"types"}
            creatorButtonProps={{
              className: "hidden",
            }}
            alwaysShowItemLabel
            actionRef={actionRef}
            actionRender={() => []}
            initialValue={[{}]}
            rules={[
              {
                validator: (rule, value) => {
                  if (
                    formRef.current?.getFieldValue("budget") <
                    value?.reduce(
                      (acc: number, record: any) => acc + record.budget,
                      0
                    )
                  ) {
                    return Promise.reject("Тоо бага байна");
                  }
                  return Promise.resolve();
                },
                message:
                  "Зардлын төрлүүдийн нийлбэр дүн нь жилийн батлагдсан төсвөөс ихгүй байх ёстой",
              },
            ]}
          >
            {(_fields, _index, action, _count) => {
              return (
                <>
                  <Row gutter={[24, 0]} className="m-0 p-0">
                    <Col span={`${_index > 0 ? 11 : 12}`}>
                      <ProFormText
                        name="title"
                        placeholder="Нэр бичих"
                        label={"Зардлын төрөл"}
                      />
                    </Col>
                    <Col span={`${_index > 0 ? 11 : 12}`}>
                      <ProFormDigit
                        name="budget"
                        placeholder="1,000,000,0001"
                        label={"Зарцуулах дүн"}
                        fieldProps={{
                          addonAfter: "₮",
                        }}
                        convertValue={(value) => moneyFormat(value)}
                      />
                    </Col>
                    <Col span={2}>
                      <div className="flex justify-between items-center mt-8">
                        {_index > 0 && (
                          <DeleteButton
                            onClick={() => actionRef?.current?.remove(_index)}
                          />
                        )}
                      </div>
                    </Col>
                  </Row>
                </>
              );
            }}
          </ProFormList>
        </Row>

        <Button
          icon={<PlusOutlined rev={undefined} />}
          type="default"
          className="border font-medium solid mb-2"
          onClick={() => actionRef.current?.add({})}
        >
          Зардлын төрөл нэмэх
        </Button>

        <Card className="bg-gray-100 border-gray-300 p-0">
          <div className="flex gap-2">
            <TbExclamationMark size={22} color="gray" />
            <div className="text-gray-500 font-semibold text-sm">
              Зардлын төрлүүдийн нийлбэр дүн нь жилийн батлагдсан төсвөөс ихгүй
              байна
            </div>
          </div>
        </Card>

        <Row gutter={[24, 24]} className="mt-4">
          <Col span={24}>
            <ProFormText
              name="description"
              placeholder="Энд тайлбар оруулна."
              label={"Тайлбар"}
              rules={FORM_ITEM_RULE()}
            />
          </Col>
        </Row>
      </div>
    </IModalForm>
  );
};
