import {
  ProFormInstance,
  ProFormSelect,
  ProFormText,
} from "@ant-design/pro-form";
import { Card, Col, Row } from "antd";
import React, { useEffect, useState } from "react";

import { useRequest } from "ahooks";
import { SectionContainer } from "components/index";
import LeafletMap from "components/map";
import { FORM_ITEM_RULE } from "config";
import Address from "service/address";

const AddressOfEnterprise = ({
  formRef,
  detail,
}: {
  formRef: React.MutableRefObject<ProFormInstance | undefined>;
  detail: any;
}) => {
  const city = useRequest(Address.city, {
    manual: true,
  });
  const district = useRequest(Address.district, {
    manual: true,
  });
  const khoroo = useRequest(Address.khoroo, {
    manual: true,
  });

  const [location, setLocation] = useState<[number, number]>(
    formRef.current?.getFieldValue("location") || [0, 0]
  );

  useEffect(() => {
    if (detail?.location) {
      setLocation([detail?.location[0], detail?.location[1]]);
    }
  }, [detail]);

  const cityId = formRef.current?.getFieldValue("city_id");

  useEffect(() => {
    if (cityId) {
      district.run(cityId);
      khoroo.run(formRef.current?.getFieldValue("district_id"));
    }
  }, [cityId]);

  return (
    <div className="h-full">
      <Card title={"Аж ахуйн нэгж, байгууллагын хаяг"} className="bg-[#F5F8F8]">
        <div className="grid grid-cols-2 gap-5">
          <div className="w-full col-span-1">
            <Row gutter={[24, 24]}>
              <Col span={24}>
                <ProFormText
                  name="company_rd"
                  placeholder={"1234567"}
                  label={"Регистрийн дугаар"}
                  fieldProps={{
                    addonAfter: "Байгууллагын нэр",
                  }}
                  rules={[
                    {
                      required: true,
                      message: "Заавал бөглөх шаардлагатай",
                    },
                    {
                      pattern: /^\d{7,}$/,
                      message: "Байгууллагын регистрийн дугаараа оруулна уу.",
                    },
                  ]}
                />
              </Col>
            </Row>
            <Row gutter={[24, 24]}>
              <Col span={24}>
                <ProFormSelect
                  name={"city_id"}
                  rules={FORM_ITEM_RULE()}
                  label="Аймаг / Нийслэл"
                  placeholder={"Аймаг / Нийслэл"}
                  onChange={(val) => {
                    district.run(val);
                    formRef.current?.setFieldsValue({
                      district_id: undefined,
                      khoroo_id: undefined,
                    });
                  }}
                  request={async () => {
                    const data = await city.runAsync();
                    return data?.map((item: any) => {
                      return {
                        label: item.name,
                        value: item.id,
                      };
                    });
                  }}
                />
              </Col>
            </Row>
            <Row gutter={[24, 24]}>
              <Col span={24} className="w-full">
                <ProFormSelect
                  name={"district_id"}
                  rules={FORM_ITEM_RULE()}
                  label="Сум / Дүүрэг"
                  onChange={(value) => {
                    khoroo.run(value);
                  }}
                  placeholder={"Сум / Дүүрэг"}
                  options={district.data?.map((item: any) => {
                    return {
                      label: item?.name,
                      value: item?.id,
                    };
                  })}
                />
              </Col>
            </Row>
            <Row gutter={[24, 24]}>
              <Col span={24} className="w-full">
                <ProFormSelect
                  name={"khoroo_id"}
                  // rules={FORM_ITEM_RULE()}
                  label="Баг / Хороо"
                  placeholder="Баг / Хороо"
                  options={khoroo?.data?.map((item: any) => {
                    return {
                      label: item?.name,
                      value: item?.id,
                    };
                  })}
                />
              </Col>
            </Row>
          </div>
          <div className="col-span-1 mt-3">
            <SectionContainer>
              <div
                style={{
                  height: "300px",
                  width: "100%",
                  marginBottom: "20px",
                  position: "relative",
                }}
              >
                <LeafletMap
                  position={{ val: location, set: setLocation }}
                  onPositionChange={(lat: number, long: number) => {
                    formRef.current?.setFieldValue("location", [lat, long]);
                  }}
                />
              </div>
              <ProFormText hidden name="location" />
              {/* <ProFormText name={"address"} rules={FORM_ITEM_RULE()} /> */}
            </SectionContainer>
          </div>
        </div>
        <Row gutter={[24, 24]}>
          <Col span={12} className="w-full">
            <ProFormText
              name={"street"}
              // rules={FORM_ITEM_RULE()}
              label="Гудамж / Хороолол"
              placeholder="Гудамж / Хороолол"
            />
          </Col>
          <Col span={12} className="w-full">
            <ProFormText
              name={"building"}
              // rules={FORM_ITEM_RULE()}
              label="Байшин / Байр"
              placeholder="Байшин / Байр"
            />
          </Col>
        </Row>
        <Row gutter={[24, 24]}>
          <Col span={12} className="w-full">
            <ProFormText
              name={"door_number"}
              // rules={FORM_ITEM_RULE()}
              label="Хашаа / Хаалганы  дугаар"
              placeholder="Хашаа / Хаалганы  дугаар"
            />
          </Col>
          <Col span={12} className="w-full">
            <ProFormText
              name={"phone_number"}
              placeholder={"Утас"}
              label={"Утас"}
              fieldProps={{
                addonBefore: "+976",
              }}
              rules={[
                {
                  required: true,
                  message: "Заавал бөглөх шаардлагатай",
                },
                {
                  pattern: /^[1-9]{1}[0-9]{7}$/g,
                  message: "Энэ талбар утасны дугаар байх ёстой",
                },
              ]}
            />
          </Col>
        </Row>
        <Row gutter={[24, 24]}>
          <Col span={12} className="w-full">
            <ProFormText
              name={"email"}
              placeholder={"Цахим шуудан"}
              label={"Цахим шуудан"}
              rules={[
                {
                  required: true,
                  message: "Заавал бөглөх шаардлагатай",
                },
                {
                  pattern: /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/,
                  message: "Энэ талбар и-мэйл хаяг байх ёстой",
                },
              ]}
            />
          </Col>
          <Col span={12} className="w-full">
            <ProFormText
              name={"website"}
              // rules={FORM_ITEM_RULE()}
              label="Цахим хуудас"
              placeholder="www.example.com"
              fieldProps={{
                addonBefore: "https://",
              }}
            />
          </Col>
        </Row>
        <Row gutter={[24, 24]}>
          <Col span={12} className="w-full">
            <ProFormText
              name={"facebook"}
              placeholder={"https://www.facebook.com/test"}
              label={"Facebook холбоос"}
            />
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default AddressOfEnterprise;
