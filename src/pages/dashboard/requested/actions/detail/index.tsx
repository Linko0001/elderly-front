import { ModalForm, ProFormInstance } from "@ant-design/pro-form";
import { useEffect, useRef, useState } from "react";
import { ActionComponentProps } from "types";
import LeftDetail from "components/detail-modal/left-detail";
import RightDetail from "components/detail-modal/right-detail";
import { Button, notification } from "antd";
import { IoMdCheckmark, IoMdClose } from "react-icons/io";
import Badge from "components/badge";
import { Migration } from "./components/migration";
import { CreatedDocument } from "./components/created-document";
import { useRequest } from "ahooks";
import requested from "service/requested";

export const DetailService = ({ ...rest }: ActionComponentProps<any>) => {
  const formRef = useRef<ProFormInstance>();

  const list = useRequest(() => requested.getUserDetail(rest.detail?.id), {
    ready: rest.open,
    onError: (err) =>
      notification.error({
        message: err.message,
      }),
  });

  console.log(rest.detail, "rest.detail");
  // const khorooAPI = useRequest(() => Address.getKhoroo(list?.data?.khoroo_id), {
  //   manual: true,
  //   onError: (err) =>
  //     notification.error({
  //       message: err.message,
  //     }),
  // });

  // const khorooAPIRun = khorooAPI.run;

  // useEffect(() => {
  //   if (rest.open && list?.data?.khoroo_id) {
  //     khorooAPIRun();
  //   }
  // }, [rest?.open, list.data?.khoroo_id, khorooAPIRun]);

  useEffect(() => {
    if (rest.open) {
      formRef.current?.setFieldsValue({
        ...rest.detail,
        birth_date: rest.detail?.birth_date ?? undefined,
        email: rest.detail?.email ?? undefined,
        family_name: rest.detail?.family_name ?? undefined,
        first_name: rest.detail?.first_name ?? undefined,
        gender: rest.detail?.gender ?? undefined,
        is_disability: rest.detail?.is_disability,
        last_name: rest.detail?.last_name,
        phone: rest.detail?.phone,
        position: rest.detail?.position,
        salary: rest.detail?.salary,
        rd: rest.detail?.rd,
      });
    }
  }, [open]);

  const detailPromt = [
    {
      name: "Ургийн овог:",
      value: list?.data?.family_name,
    },
    {
      name: "Регистрийн дугаар:",
      value: list?.data?.rd,
    },
    {
      name: "Нас:",
      value: list?.data?.age,
    },
    {
      name: "Хүйс:",
      value: list?.data?.gender === 0 ? "Эрэгтэй" : "Эмэгтэй",
    },
    {
      name: "Гэрлэлтийн байдал:",
      value: list?.data?.marriage,
    },
    {
      name: "Ам бүл",
      value: list?.data?.family_count,
    },
    {
      name: "Хүүхдийн тоо:",
      value: list?.data?.children_count,
    },
    {
      name: "Асруулж байгаа шалтгаан:",
      value: list?.data?.reason,
    },
    {
      name: "Хөгжлийн бэрхшээлтэй эсэх:",
      value: list?.data?.is_disability ? "Тийм" : "Үгүй",
    },
    {
      name: "Онош, ХЧА-ын хувь:",
      value: list?.data?.disability_desc,
    },
    {
      name: "Аймаг / Нийслэл:",
      value: list?.data?.address?.city?.name,
    },
    {
      name: "Сум /Дүүрэг:",
      value: list?.data?.address?.district?.name,
    },
    {
      name: "Баг / Хороо:",
      value: list?.data?.address?.khoroo?.name,
    },
    {
      name: "Гудамж / Хороолол:",
      value: list?.data?.address?.street,
    },
    {
      name: "Хашаа / Хаалганы дугаар:",
      value: list?.data?.address?.description,
    },
  ];
  const rightItems = [
    {
      key: "1",
      label: "Шилжилт хөдөлгөөн",
      children: <Migration data={list?.data} />,
    },
    {
      key: "2",
      label: "Бүрдүүлсэн бичиг баримт",
      children: <CreatedDocument data={list?.data} />,
    },
    {
      key: "3",
      label: "Tab 3",
      children: "Content of Tab Pane 3",
    },
  ];

  const leftitems = [
    {
      key: "1",
      label: <div className="font-semibold text-base">Хувийн мэдээлэл</div>,
      children: (
        <div>
          {detailPromt?.slice(0, 10)?.map((item, index) => {
            return (
              <div
                key={index}
                className="mb-4 pt-0 mt-0 w-full flex justify-between"
              >
                <div className="text-[#475467] mt-2 col-span-1 font-normal w-[60%] text-base">
                  {item.name}
                </div>
                <div className="font-semibold  mt-2 w-[40%]">{item.value}</div>
              </div>
            );
          })}
        </div>
      ),
    },
    {
      key: "2",
      label: <div className="font-semibold text-base">Оршин суугаа хаяг</div>,
      children: (
        <div>
          {detailPromt?.slice(10, 15)?.map((item, index) => {
            return (
              <div
                key={index}
                className="mb-4 pt-0 mt-0 w-full flex justify-between"
              >
                <div className="text-[#475467] mt-2 col-span-1 font-normal w-[60%] text-base">
                  {item.name}
                </div>
                <div className="font-semibold  mt-2 w-[40%]">{item.value}</div>
              </div>
            );
          })}
        </div>
      ),
    },
  ];

  return (
    <ModalForm
      open={rest.open}
      width={1330}
      title={
        <div className="flex items-center gap-4 px-7 py-4">
          <div className="text-base text-gray-800 font-semibold">
            {"Ажилтны дэлгэрэнгүй мэдээлэл"} {"(РБ02292919)"}
          </div>
          <div>
            <Badge title="Хүсэлт гаргасан" color="yellow" />
          </div>
        </div>
      }
      scrollToFirstError={{
        behavior: "smooth",
        block: "center",
        inline: "center",
      }}
      style={{
        top: 1,
      }}
      layout="vertical"
      className="p-1 pt-4"
      labelAlign="left"
      colProps={{
        span: 12,
      }}
      modalProps={{
        onCancel: rest.onCancel,
        className: "custom-ant-modal-footer-remove",
      }}
      submitter={{
        render: ({ submit }) => {
          return (
            <div className="flex items-center justify-end w-full px-10 border-t border-solid border-b-0 border-l-0 border-r-0 border-gray-300 py-5">
              <div className="flex items-center gap-1">
                <Button
                  size="large"
                  className="w-1/2  bg-error-400 text-sm flex items-center justify-center"
                  type="primary"
                  onClick={() => {
                    rest.setCloseModal(rest.detail);
                  }}
                >
                  <IoMdClose
                    accentHeight={11.67}
                    color="#fff"
                    size={13}
                    className="mx-2"
                  />
                  Татгалзах
                </Button>
                <Button
                  size="large"
                  className="w-1/2  bg-[#F79009] text-sm flex items-center justify-center"
                  type="primary"
                  onClick={() => {
                    rest.setWaitModal(rest.detail);
                  }}
                >
                  <IoMdCheckmark color="#fff" size={13} className="mx-2" />
                  Хүлээлэгт оруулах
                </Button>
                <Button
                  size="large"
                  className="w-1/2 text-sm flex items-center justify-center"
                  type="primary"
                  onClick={() => rest.setApproveModal(rest.detail)}
                >
                  <IoMdCheckmark color="#fff" size={13} className="mx-2" />
                  Хүлээж авах
                </Button>
              </div>
            </div>
          );
        },
      }}
    >
      <div className="w-full flex gap-4">
        <div className="w-[35%]">
          <LeftDetail
            items={leftitems}
            last_name={rest.detail?.last_name}
            first_name={rest.detail?.first_name}
            avatar={rest.detail?.profile?.physical_path}
          />
        </div>
        <div className="w-[65%]">
          <RightDetail items={rightItems} />
        </div>
      </div>
    </ModalForm>
  );
};
