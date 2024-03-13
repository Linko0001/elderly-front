import { PlusOutlined } from "@ant-design/icons";
import {
  FormListActionType,
  ProFormDigit,
  ProFormList,
  ProFormRadio,
  ProFormText,
  ProFormTextArea,
} from "@ant-design/pro-form";
import { Button, Col, Row } from "antd";
import { DeleteButton, SectionContainer } from "components/index";
import { FORM_ITEM_RULE } from "config";
import { useEffect, useRef, useState } from "react";
import { moneyFormat } from "utils/index";

export const Info = ({}) => {
  const actionRef = useRef<FormListActionType>();
  const [addMoney, setAddingMoney] = useState<number[]>([]);
  const total = addMoney.reduce((a, b) => a + b, 0);

  return (
    <SectionContainer>
      <ProFormRadio.Group
        fieldProps={{
          defaultValue: false,
        }}
        name="is_organization"
        options={[
          {
            label: "Хувь хүн",
            value: false,
          },
          {
            label: "Байгууллага",
            value: true,
          },
        ]}
      />
      <Row gutter={[24, 24]}>
        <Col span={24}>
          <ProFormText
            name={"first_name"}
            placeholder={"Хандивлагчийн нэр"}
            label={"Хандивлагчийн нэр"}
            rules={FORM_ITEM_RULE()}
          />
        </Col>
      </Row>

      <ProFormList
        name={"goods"}
        creatorButtonProps={{
          className: " hidden",
        }}
        actionRef={actionRef}
        actionRender={() => []}
      >
        {(_fields, _index, action, _count) => {
          const [quantity, setQuantity] = useState(0);
          const [unit_amount, setUnitAmount] = useState(0);
          const add = moneyFormat(Number(quantity * unit_amount) || 0);
          useEffect(() => {
            const newTotal = [...addMoney];
            newTotal[_index] = quantity * unit_amount;
            setAddingMoney(newTotal);
          }, [quantity, unit_amount]);

          return (
            <div className={`${_index >= 0 && "mt-0"}`}>
              <div className="flex items-center gap-2">
                <>
                  <ProFormText
                    name={"name"}
                    label="Хандивласан бараа"
                    placeholder={"Бараа"}
                  />
                  <ProFormDigit
                    name={"quantity"}
                    label="Тоо ширхэг"
                    placeholder={"Тоо ширхэг"}
                    fieldProps={{
                      onChange: (e) => {
                        setQuantity(e === null ? 0 : e);
                      },
                    }}
                  />
                  <ProFormDigit
                    name={"unit_amount"}
                    label="Нэгжийн үнэ"
                    placeholder={"Тоо ширхэг"}
                    shouldUpdate
                    fieldProps={{
                      onChange: (e) => {
                        setUnitAmount(e === null ? 0 : e);
                      },
                    }}
                  />
                  <ProFormDigit
                    label="Нийт үнэ"
                    placeholder={"Нийт үнэ"}
                    shouldUpdate
                    fieldProps={{
                      value: add === null ? 0 : (add as any),
                    }}
                    disabled
                  />
                </>
                <DeleteButton
                  onClick={() => actionRef?.current?.remove(_index)}
                />
              </div>
            </div>
          );
        }}
      </ProFormList>
      <div className="flex justify-between items-center">
        <Button
          icon={<PlusOutlined rev={undefined} />}
          type="primary"
          ghost
          className="mb-3 border-0  font-medium text-[#144E5A]"
          onClick={() => actionRef.current?.add({})}
        >
          Нэмэх
        </Button>
        <p className="text-sm font-medium">
          Одоогоор нийт : {moneyFormat(total) + "₮"}
        </p>
      </div>

      <Row gutter={[24, 24]}>
        <Col span={12}>
          <ProFormText
            name={"phone_number"}
            placeholder={"Утасны дугаар"}
            fieldProps={{
              addonBefore: "+976",
            }}
            rules={
              (FORM_ITEM_RULE(),
              [
                {
                  pattern: /^[1-9]{1}[0-9]{7}$/g,
                  message: "Энэ талбар утасны дугаар байх ёстой",
                },
              ])
            }
            label="Утасны дугаар"
          />
        </Col>
      </Row>

      <Row gutter={[24, 24]} style={{ marginTop: 15 }}>
        <Col span={24}>
          <ProFormTextArea
            rules={FORM_ITEM_RULE()}
            name={"description"}
            placeholder={"Тайлбар"}
            label="Тайлбар"
          />
        </Col>
      </Row>
    </SectionContainer>
  );
};
