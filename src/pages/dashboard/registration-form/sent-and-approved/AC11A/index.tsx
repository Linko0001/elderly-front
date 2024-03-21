import { ProFormInstance } from "@ant-design/pro-form";
import { PageLoading } from "@ant-design/pro-layout";
import { useRequest } from "ahooks";
import { Col, Row, notification } from "antd";
import { PROPERTY_TYPE, RESPONSIBILITY_TYPE } from "config";
import dayjs from "dayjs";
import React, { useEffect, useRef } from "react";
import Address from "service/address";
import register_form from "service/registration-form";

const SentAC11A: React.FC = () => {
  const getAC11A = useRequest(register_form.getDocumentAC11A, {
    manual: true,
    onError(err) {
      notification.error({
        message: err.message,
      });
    },
  });

  useEffect(() => {
    getAC11A.runAsync();
  }, []);

  return (
    <div className="w-full">
      {getAC11A.loading ? (
        <PageLoading />
      ) : (
        <div className="flex flex-col gap-5">
          <Row gutter={[24, 24]}>
            <Col span={24}>
              <div className="bg-[#F5F8F8] p-[24px] rounded-xl">
                <span className="text-base font-medium text-[#101828]">
                  Аж ахуйн нэгж, байгууллагын хаяг
                </span>
                <div className="grid grid-cols-2 gap-5">
                  <div className="w-full col-span-1 flex flex-col gap-5 mt-5">
                    <Row gutter={[24, 24]}>
                      <Col span={12}>
                        <div className="text-base font-normal text-gray-600">
                          Регистрийн дугаар
                        </div>
                      </Col>
                      <Col span={12}>
                        <div className="text-base font-bold text-gray-900">
                          {getAC11A.data?.company_rd}
                        </div>
                      </Col>
                    </Row>
                    <Row gutter={[24, 24]}>
                      <Col span={12}>
                        <div className="text-base font-normal text-gray-600">
                          Аймаг / Нийслэл
                        </div>
                      </Col>
                      <Col span={12}>
                        <div className="text-base font-bold text-gray-900">
                          {getAC11A.data?.city?.name}
                        </div>
                      </Col>
                    </Row>
                    <Row gutter={[24, 24]}>
                      <Col span={12}>
                        <div className="text-base font-normal text-gray-600">
                          Сум /Дүүрэг
                        </div>
                      </Col>
                      <Col span={12}>
                        <div className="text-base font-bold text-gray-900">
                          {getAC11A.data?.district?.name}
                        </div>
                      </Col>
                    </Row>
                    <Row gutter={[24, 24]}>
                      <Col span={12}>
                        <div className="text-base font-normal text-gray-600">
                          Баг / Хороо
                        </div>
                      </Col>
                      <Col span={12}>
                        <div className="text-base font-bold text-gray-900">
                          {getAC11A.data?.khoroo?.name}
                        </div>
                      </Col>
                    </Row>
                    <Row gutter={[24, 24]}>
                      <Col span={12}>
                        <div className="text-base font-normal text-gray-600">
                          Байшин / Байр
                        </div>
                      </Col>
                      <Col span={12}>
                        <div className="text-base font-bold text-gray-900">
                          {getAC11A.data?.building}
                        </div>
                      </Col>
                    </Row>
                    <Row gutter={[24, 24]}>
                      <Col span={12}>
                        <div className="text-base font-normal text-gray-600">
                          Хашаа / Хаалганы дугаар
                        </div>
                      </Col>
                      <Col span={12}>
                        <div className="text-base font-bold text-gray-900">
                          {getAC11A.data?.door_number}
                        </div>
                      </Col>
                    </Row>
                  </div>
                  <div className="w-full col-span-1 flex flex-col gap-5 mt-5">
                    <Row gutter={[24, 24]}>
                      <Col span={12}>
                        <div className="text-base font-normal text-gray-600">
                          Утас
                        </div>
                      </Col>
                      <Col span={12}>
                        <div className="text-base font-bold text-gray-900">
                          {getAC11A.data?.phone_number}
                        </div>
                      </Col>
                    </Row>
                    <Row gutter={[24, 24]}>
                      <Col span={12}>
                        <div className="text-base font-normal text-gray-600">
                          Цахим шуудан
                        </div>
                      </Col>
                      <Col span={12}>
                        <div className="text-base font-bold text-gray-900">
                          {getAC11A.data?.email}
                        </div>
                      </Col>
                    </Row>
                    <Row gutter={[24, 24]}>
                      <Col span={12}>
                        <div className="text-base font-normal text-gray-600">
                          Цахим хуудас
                        </div>
                      </Col>
                      <Col span={12}>
                        <div className="text-base font-bold text-gray-900">
                          {getAC11A.data?.website}
                        </div>
                      </Col>
                    </Row>
                    <Row gutter={[24, 24]}>
                      <Col span={12}>
                        <div className="text-base font-normal text-gray-600">
                          Facebook холбоос
                        </div>
                      </Col>
                      <Col span={12}>
                        <div className="text-base font-bold text-gray-900">
                          {getAC11A.data?.facebook}
                        </div>
                      </Col>
                    </Row>
                  </div>
                </div>
              </div>
            </Col>
          </Row>
          <Row gutter={[24, 24]}>
            <Col span={8}>
              <div className="bg-[#F5F8F8] p-[24px] rounded-xl">
                <span className="text-base font-medium text-[#101828]">
                  Хариуцлагын хэлбэр
                </span>
                <div className="w-full col-span-1 flex flex-col gap-7 mt-5">
                  <Row gutter={[24, 24]}>
                    <Col span={12}>
                      <div className="text-base font-normal text-gray-600">
                        Асрамжийн үйл ажиллагаа явуулж эхэлсэн он, сар, өдөр
                      </div>
                    </Col>
                    <Col span={12}>
                      <div className="text-base font-bold text-gray-900">
                        {dayjs(getAC11A.data?.start_date).format("YYYY-MM-DD")}
                      </div>
                    </Col>
                  </Row>
                  <Row gutter={[24, 24]}>
                    <Col span={12}>
                      <div className="text-base font-normal text-gray-600">
                        Хариуцлагын хэлбэр
                      </div>
                    </Col>
                    <Col span={12}>
                      <div className="text-base font-bold text-gray-900">
                        {RESPONSIBILITY_TYPE.map((el) => {
                          return (
                            el.value === getAC11A.data?.responsibility_type &&
                            el.label
                          );
                        })}
                      </div>
                    </Col>
                  </Row>
                  <Row gutter={[24, 24]}>
                    <Col span={12}>
                      <div className="text-base font-normal text-gray-600">
                        Өмчийн хэлбэр
                      </div>
                    </Col>
                    <Col span={12}>
                      <div className="text-base font-bold text-gray-900">
                        {PROPERTY_TYPE.map((el) => {
                          return (
                            el.value === getAC11A.data?.property_type &&
                            el.label
                          );
                        })}
                      </div>
                    </Col>
                  </Row>
                </div>
              </div>
            </Col>
            <Col span={8}>
              <div className="bg-[#F5F8F8] p-[24px] rounded-xl">
                <span className="text-base font-medium text-[#101828]">
                  Хүчин чадлын үзүүлэлт
                </span>
                <div className="w-full col-span-1 flex flex-col gap-5 mt-5">
                  <Row gutter={[24, 24]}>
                    <Col span={12}>
                      <div className="text-base font-normal text-gray-600">
                        Хүлээн авах боломжтой хүний тоо
                      </div>
                    </Col>
                    <Col span={12}>
                      <div className="text-base font-bold text-gray-900">
                        {getAC11A.data?.possible_people_number}
                      </div>
                    </Col>
                  </Row>
                  <Row gutter={[24, 24]}>
                    <Col span={12}>
                      <div className="text-base font-normal text-gray-600">
                        Орны тоо
                      </div>
                    </Col>
                    <Col span={12}>
                      <div className="text-base font-bold text-gray-900">
                        {getAC11A.data?.bed_count}
                      </div>
                    </Col>
                  </Row>
                  <Row gutter={[24, 24]}>
                    <Col span={12}>
                      <div className="text-base font-normal text-gray-600">
                        Ширээ
                      </div>
                    </Col>
                    <Col span={12}>
                      <div className="text-base font-bold text-gray-900">
                        {getAC11A.data?.table_count}
                      </div>
                    </Col>
                  </Row>
                  <Row gutter={[24, 24]}>
                    <Col span={12}>
                      <div className="text-base font-normal text-gray-600">
                        Сандал
                      </div>
                    </Col>
                    <Col span={12}>
                      <div className="text-base font-bold text-gray-900">
                        {getAC11A.data?.chair_count}
                      </div>
                    </Col>
                  </Row>
                </div>
              </div>
            </Col>
            <Col span={8}>
              <div className="bg-[#F5F8F8] p-[24px] rounded-xl">
                <span className="text-base font-medium text-[#101828]">
                  Холбоо барих хүний талаарх мэдээлэл
                </span>
                <div className="w-full col-span-1 flex flex-col gap-4 mt-5">
                  <Row gutter={[24, 24]}>
                    <Col span={12}>
                      <div className="text-base font-normal text-gray-600">
                        Овог
                      </div>
                    </Col>
                    <Col span={12}>
                      <div className="text-base font-bold text-gray-900">
                        {getAC11A.data?.contact_last_name}
                      </div>
                    </Col>
                  </Row>
                  <Row gutter={[24, 24]}>
                    <Col span={12}>
                      <div className="text-base font-normal text-gray-600">
                        Нэр
                      </div>
                    </Col>
                    <Col span={12}>
                      <div className="text-base font-bold text-gray-900">
                        {getAC11A.data?.contact_first_name}
                      </div>
                    </Col>
                  </Row>
                  <Row gutter={[24, 24]}>
                    <Col span={12}>
                      <div className="text-base font-normal text-gray-600">
                        Албан тушаал
                      </div>
                    </Col>
                    <Col span={12}>
                      <div className="text-base font-bold text-gray-900">
                        {getAC11A.data?.contact_position}
                      </div>
                    </Col>
                  </Row>
                  <Row gutter={[24, 24]}>
                    <Col span={12}>
                      <div className="text-base font-normal text-gray-600">
                        Утас
                      </div>
                    </Col>
                    <Col span={12}>
                      <div className="text-base font-bold text-gray-900">
                        {getAC11A.data?.contact_phone_number}
                      </div>
                    </Col>
                  </Row>
                  <Row gutter={[24, 24]}>
                    <Col span={12}>
                      <div className="text-base font-normal text-gray-600">
                        Цахим шуудан
                      </div>
                    </Col>
                    <Col span={12}>
                      <div className="text-base font-bold text-gray-900">
                        {getAC11A.data?.contact_email}
                      </div>
                    </Col>
                  </Row>
                </div>
              </div>
            </Col>
          </Row>
        </div>
      )}
    </div>
  );
};

export default SentAC11A;
