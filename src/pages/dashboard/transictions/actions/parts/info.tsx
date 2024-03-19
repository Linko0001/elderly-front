import { UserOutlined } from "@ant-design/icons";
import ProForm, {
  FormListActionType,
  ProFormCheckbox,
  ProFormDatePicker,
  ProFormDigit,
  ProFormInstance,
  ProFormSelect,
  ProFormText,
  ProFormTextArea,
} from "@ant-design/pro-form";
import { useRequest } from "ahooks";
import { Avatar, Col, Row, notification } from "antd";
import { SectionContainer, UploadButton } from "components/index";
import {
  FORM_ITEM_RULE,
  TransictionsStatusArray,
  workersGenderArray,
} from "config";
import { debounce } from "lodash";
import { useEffect, useRef, useState } from "react";
import Address from "service/address";
import careInformation from "service/care-information";
import file from "service/file";
import workers from "service/workers";

interface SelectOption {
  value: number;
  label: React.ReactNode;
}

export const Info = ({}) => {
  const city = useRequest(Address.city, {
    manual: true,
  });

  const district = useRequest(Address.district, {
    manual: true,
  });

  const khoroo = useRequest(Address.khoroo, {
    manual: true,
  });

  const allCareCenters = useRequest(Address.AllCareCenters, {
    manual: true,
    onError: (err) =>
      notification.error({
        message: err.message,
      }),
  });

  const choisonCentersEmployes = useRequest(workers.choisenCareCentersWorkers, {
    manual: true,
    onError: (err) =>
      notification.error({
        message: err.message,
      }),
  });

  const elderies = useRequest(careInformation.getElderlyList, {
    manual: true,
    onError: (err) =>
      notification.error({
        message: err.message,
      }),
  });

  const getWorkers = useRequest(workers.getWorkers, {
    manual: true,
    onError: (err) =>
      notification.error({
        message: err.message,
      }),
  });

  useEffect(() => {
    elderies.run({ current: 1, pageSize: 20, status: 6 }); // Идвэхтэй үйлчлүүлэгчийн жагсаалтийг авахдаа status ийг 6 болгож дуудна
    getWorkers.run({ current: 1, pageSize: 20 });
    allCareCenters.run({});
  }, []);

  const debouncedSearchElderlies = debounce((value) => {
    elderies.run({
      current: 1,
      pageSize: 20,
      status: 6,
      query: value,
    });
  }, 1000);

  const debouncedSearchWorkers = debounce((value) => {
    getWorkers.run({
      current: 1,
      pageSize: 20,
      query: value,
    });
  }, 1000);

  const debouncedSearchAllCareCenter = debounce((value) => {
    allCareCenters.run({
      query: value,
    });
  }, 1000);

  const [choisenCareCenter, setChoisenCareCenter] = useState<number>(0);
  const debouncedChoisenWorkers = debounce((value) => {
    choisonCentersEmployes.run({
      query: value,
      car_center_id: choisenCareCenter,
    });
  }, 1000);

  return (
    <>
      <SectionContainer>
        <ProForm.Item noStyle shouldUpdate>
          {(form) => {
            return (
              <>
                <ProFormSelect
                  name={"elderly_id"}
                  label="Үйлчлүүлэгч"
                  shouldUpdate
                  fieldProps={{
                    showSearch: true,
                    loading: elderies.loading,
                    filterOption: false,
                    onSearch: debouncedSearchElderlies,
                  }}
                  required
                  placeholder="Сонгох"
                  options={elderies?.data?.items.reduce<SelectOption[]>(
                    (acc, record) => {
                      acc.push({
                        label: (
                          <div className="flex gap-2 items-center">
                            <Avatar
                              size={"small"}
                              icon={<UserOutlined rev={undefined} />}
                            />
                            <span>{`${record?.elderly?.last_name?.substring(
                              0,
                              1
                            )}. ${record?.elderly?.first_name}`}</span>
                          </div>
                        ),
                        value: record.elderly?.id,
                      });
                      return acc;
                    },
                    []
                  )}
                />
                <ProFormSelect
                  name={"movement_type"}
                  shouldUpdate
                  options={TransictionsStatusArray.map((el) => ({ ...el }))}
                  rules={FORM_ITEM_RULE()}
                  label="Шийдвэрийн төрөл"
                  initialValue={TransictionsStatusArray[0].value}
                />
                {form.getFieldValue("movement_type") === 11 && (
                  <>
                    <ProFormSelect
                      name={"toCareCenterID"}
                      label="Асрамжийн газар"
                      shouldUpdate
                      fieldProps={{
                        showSearch: true,
                        loading: elderies.loading,
                        filterOption: false,
                        onSearch: debouncedSearchAllCareCenter,
                        onChange: (value: number, optionLabelProp) => {
                          choisonCentersEmployes.run({ car_center_id: value });
                          setChoisenCareCenter(value);
                        },
                      }}
                      required
                      placeholder="Сонгох"
                      options={allCareCenters?.data?.reduce<SelectOption[]>(
                        (acc, record) => {
                          acc.push({
                            label: (
                              <div className="flex gap-2 items-center">
                                <Avatar
                                  size={"small"}
                                  src={file.fileToUrl(
                                    record.logo?.physical_path || "AS"
                                  )}
                                />
                                <span>{record.organization_name}</span>
                              </div>
                            ),
                            value: record.id,
                          });
                          return acc;
                        },
                        []
                      )}
                    />
                    <ProFormText
                      name={"unique_number"}
                      label="Дугаар"
                      placeholder="008"
                    />
                    <ProFormDatePicker
                      name={"out_date"}
                      label="Огноо"
                      placeholder={"Огноо сонгох"}
                    />
                    <UploadButton
                      required={false}
                      name={"protocols"}
                      label="Файл хавсаргах"
                    />
                    <ProFormTextArea
                      name={"description"}
                      label="Шилжих шалтгаан"
                      placeholder="Шилжих болсон шалтгаан"
                    />
                    <h1 className="text-[#1D2939] text-lg ">
                      Хүлээлгэж өгсөн
                      {/* <span className="text-gray-500 ">
                        (Батсүмбэр асрамжийн газар)
                      </span> */}
                    </h1>
                    <ProFormSelect
                      name={"delivered_employees"}
                      label="Албан тушаалтнууд"
                      shouldUpdate
                      rules={FORM_ITEM_RULE()}
                      mode="multiple"
                      fieldProps={{
                        showSearch: true,
                        loading: getWorkers.loading,
                        filterOption: false,
                        onSearch: debouncedSearchWorkers,
                      }}
                      placeholder="Сонгох"
                      options={getWorkers?.data?.items.reduce<SelectOption[]>(
                        (acc, record) => {
                          acc.push({
                            label: (
                              <div className="flex gap-2 items-center">
                                <Avatar
                                  shape="circle"
                                  size={"small"}
                                  src={file.fileToUrl(
                                    record.profile?.physical_path || "AS"
                                  )}
                                />
                                <span>{`${record?.last_name?.substring(
                                  0,
                                  1
                                )}. ${record?.first_name}`}</span>
                              </div>
                            ),
                            value: record?.id,
                          });
                          return acc;
                        },
                        []
                      )}
                    />
                    <h1 className="text-[#1D2939] text-lg ">
                      Хүлээж авсан
                      {/* <span className="text-gray-500 ">
                        {form.getFieldValue("toCareCenterID")}
                      </span> */}
                    </h1>
                    <ProFormSelect
                      name={"received_employees"}
                      label="Албан тушаалтнууд"
                      shouldUpdate
                      mode="multiple"
                      // rules={FORM_ITEM_RULE()}
                      fieldProps={{
                        showSearch: true,
                        loading: choisonCentersEmployes.loading,
                        filterOption: false,
                        onSearch: debouncedChoisenWorkers,
                      }}
                      placeholder="Сонгох"
                      options={choisonCentersEmployes?.data?.reduce<
                        SelectOption[]
                      >((acc, record) => {
                        acc.push({
                          label: (
                            <div className="flex gap-2 items-center">
                              <Avatar
                                size={"small"}
                                icon={<UserOutlined rev={undefined} />}
                              />
                              <span>{`${record?.last_name?.substring(0, 1)}. ${
                                record?.first_name
                              }`}</span>
                            </div>
                          ),
                          value: record.id,
                        });
                        return acc;
                      }, [])}
                    />
                  </>
                )}
                {form.getFieldValue("movement_type") === 12 && (
                  <>
                    <ProFormText
                      name={"unique_number"}
                      label="Дугаар"
                      placeholder="008"
                    />
                    <ProFormTextArea
                      name={"description"}
                      label="Шалтгаан"
                      placeholder="Гарах болсон шалтгаан"
                    />
                    <ProFormDatePicker
                      name={"out_date"}
                      label="Огноо"
                      placeholder={"Огноо сонгох"}
                    />
                    <UploadButton
                      required={false}
                      name={"protocols"}
                      label="Файл хавсаргах"
                    />

                    <h1 className="text-[#1D2939] text-lg ">Хүлээлгэж авсан</h1>
                    <Row gutter={[24, 24]}>
                      <Col span={8}>
                        <ProFormText
                          name={["received_person", "first_name"]}
                          label="Нэр"
                          placeholder="Нэр оруулна уу"
                        />
                      </Col>
                      <Col span={8}>
                        <ProFormText
                          name={["received_person", "who"]}
                          label="Хэн болох"
                          placeholder="Хүүхэд"
                        />
                      </Col>
                      <Col span={8}>
                        <ProFormText
                          name={["received_person", "phone_number"]}
                          label="Холбоо барих утасны дугаар"
                          placeholder="94112725"
                          rules={
                            (FORM_ITEM_RULE(),
                            [
                              {
                                pattern: /^[1-9]{1}[0-9]{7}$/g,
                                message: "Энэ талбар утасны дугаар байх ёстой",
                              },
                            ])
                          }
                        />
                      </Col>
                    </Row>
                    <h1 className="text-[#1D2939] text-lg ">Хүлээлгэж өгсөн</h1>
                    <ProFormSelect
                      name={"delivered_employees"}
                      label="Албан тушаалтнууд"
                      shouldUpdate
                      mode="multiple"
                      fieldProps={{
                        showSearch: true,
                        loading: getWorkers.loading,
                        filterOption: false,
                        onSearch: debouncedSearchWorkers,
                      }}
                      placeholder="Сонгох"
                      options={getWorkers?.data?.items.reduce<SelectOption[]>(
                        (acc, record) => {
                          acc.push({
                            label: (
                              <div className="flex gap-2 items-center">
                                <Avatar
                                  shape="circle"
                                  size={"small"}
                                  src={file.fileToUrl(
                                    record.profile?.physical_path || "AS"
                                  )}
                                />
                                <span>{`${record?.last_name?.substring(
                                  0,
                                  1
                                )}. ${record?.first_name}`}</span>
                              </div>
                            ),
                            value: record?.id,
                          });
                          return acc;
                        },
                        []
                      )}
                    />
                  </>
                )}
                {form.getFieldValue("movement_type") === 13 && (
                  <>
                    <ProFormText
                      name={"number"}
                      label="Дугаар"
                      placeholder="008"
                    />
                    <ProFormTextArea
                      name={"number"}
                      label="Шалтгаан"
                      placeholder="Гарах болсон шалтгаан"
                    />
                    <ProFormSelect
                      name={"elderly_id"}
                      label="Тэмдэглэл"
                      shouldUpdate
                      fieldProps={{
                        showSearch: true,
                        loading: elderies.loading,
                        filterOption: false,
                        onSearch: debouncedChoisenWorkers,
                      }}
                      placeholder="Сонгох"
                      options={elderies?.data?.items.reduce<SelectOption[]>(
                        (acc, record) => {
                          acc.push({
                            label: (
                              <div className="flex gap-2 items-center">
                                <Avatar
                                  size={"small"}
                                  icon={<UserOutlined rev={undefined} />}
                                />
                                <span>{`${record?.elderly?.last_name?.substring(
                                  0,
                                  1
                                )}. ${record?.elderly?.first_name}`}</span>
                              </div>
                            ),
                            value: record.elderly?.id,
                          });
                          return acc;
                        },
                        []
                      )}
                    />
                    <ProFormDatePicker
                      name={"received_date"}
                      label="Огноо"
                      placeholder={"Огноо сонгох"}
                    />
                    <UploadButton
                      required={false}
                      name={"three_way_contract"}
                      label="Файл хавсаргах"
                    />
                    <SectionContainer label="Хүлээлгэж авсан">
                      <Row gutter={[24, 24]}>
                        <Col span={8}>
                          <ProFormSelect
                            name={["delivered_person", "city_id"]}
                            // rules={FORM_ITEM_RULE()}
                            label="Аймаг / Нийслэл"
                            onChange={(val) => {
                              district.run(val);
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
                        <Col span={8} className="w-full">
                          <ProFormSelect
                            name={["delivered_person", "district_id"]}
                            // rules={FORM_ITEM_RULE()}
                            label="Сум / Дүүрэг"
                            onChange={(value) => {
                              khoroo.run(value);
                            }}
                            options={district.data?.map((item: any) => {
                              return {
                                label: item?.name,
                                value: item?.id,
                              };
                            })}
                          />
                        </Col>
                        <Col span={8} className="w-full">
                          <ProFormSelect
                            name={["delivered_person", "khoroo_id"]}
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
                      <Row gutter={[24, 24]}>
                        <Col span={8}>
                          <ProFormText
                            name={["delivered_person", "first_name"]}
                            placeholder={"Нэр оруулна уу"}
                            label={"Нэр"}
                            // rules={FORM_ITEM_RULE()}
                          />
                        </Col>
                        <Col span={8} className="w-full">
                          <ProFormText
                            name={["delivered_person", "position"]}
                            placeholder={"Албан тушаал"}
                            label={"Албан тушаал"}
                            // rules={FORM_ITEM_RULE()}
                          />
                        </Col>
                        <Col span={8} className="w-full">
                          <ProFormText
                            name={["delivered_person", "phone_number"]}
                            placeholder={"94112725"}
                            label={"Холбоо барих утасны дугаар"}
                            rules={
                              (FORM_ITEM_RULE(),
                              [
                                {
                                  pattern: /^[1-9]{1}[0-9]{7}$/g,
                                  message:
                                    "Энэ талбар утасны дугаар байх ёстой",
                                },
                              ])
                            }
                          />
                        </Col>
                      </Row>
                    </SectionContainer>
                    <h1 className="text-[#1D2939] text-lg ">Хүлээлгэж өгсөн</h1>
                    <ProFormSelect
                      name={"elderly_id"}
                      label="Албан тушаалтнууд"
                      shouldUpdate
                      fieldProps={{
                        showSearch: true,
                        loading: elderies.loading,
                        filterOption: false,
                        onSearch: debouncedChoisenWorkers,
                      }}
                      placeholder="Сонгох"
                      options={elderies?.data?.items.reduce<SelectOption[]>(
                        (acc, record) => {
                          acc.push({
                            label: (
                              <div className="flex gap-2 items-center">
                                <Avatar
                                  size={"small"}
                                  icon={<UserOutlined rev={undefined} />}
                                />
                                <span>{`${record?.elderly?.last_name?.substring(
                                  0,
                                  1
                                )}. ${record?.elderly?.first_name}`}</span>
                              </div>
                            ),
                            value: record.elderly?.id,
                          });
                          return acc;
                        },
                        []
                      )}
                    />
                  </>
                )}
                {form.getFieldValue("movement_type") === 14 && (
                  <>
                    <ProFormText
                      name={"number"}
                      label="Дугаар"
                      placeholder="008"
                    />
                    <ProFormDatePicker
                      name={"received_date"}
                      label="Нас барсан огноо"
                      placeholder={"Огноо сонгох"}
                    />

                    <UploadButton
                      name={"number"}
                      label="Нас барсны гэрчилгээ"
                      placeholder="Гарах болсон шалтгаан"
                    />
                    <UploadButton
                      name={"number"}
                      label="Шүүх эмнэлгийн тодорхойлолт"
                      placeholder="Гарах болсон шалтгаан"
                    />

                    <h1 className="text-[#1D2939] text-lg ">Буяны ажил</h1>
                    <Row gutter={[24, 24]}>
                      <Col span={12}>
                        <ProFormText
                          name={"number"}
                          label="Буяны ажил гүйцэтгэгч байгууллага"
                          placeholder="Байгууллагын нэр оуулна уу"
                        />
                      </Col>
                      <Col span={12}>
                        <ProFormText
                          name={"number"}
                          label="Холбоо барих утасны дугаар"
                          placeholder="olivia@untitledui.com"
                        />
                      </Col>
                    </Row>
                    <ProFormTextArea
                      name={"number"}
                      label="Оршуулсан байршил"
                      placeholder="Оршуулсан газрын байршил"
                    />
                  </>
                )}
              </>
            );
          }}
        </ProForm.Item>
      </SectionContainer>
    </>
  );
};
