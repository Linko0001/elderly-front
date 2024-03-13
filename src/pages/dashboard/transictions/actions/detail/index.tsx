import { ModalForm } from "@ant-design/pro-form";
import { useRequest } from "ahooks";
import { Button, notification } from "antd";
import Badge from "components/badge";
import LeftDetail from "components/detail-modal/left-detail";
import RightDetail from "components/detail-modal/right-detail";
import { IoMdCheckmark } from "react-icons/io";
import transictions from "service/transictions";
import { ActionComponentProps } from "types";
import { CreatedDocument } from "./components/created-document";
import { Documents } from "./components/documents";
import { HealthConditionDocument } from "./components/health_condition";
import { Notes } from "./components/notes";
import { getColor } from "../..";
import { TransictionsStatus } from "config";
import { TbSwitchHorizontal } from "react-icons/tb";

export const DetailService = ({ ...rest }: ActionComponentProps<any>) => {
  console.log(rest?.detail, "rest");
  const list = useRequest(
    () => transictions.getTransictionUserDetail(rest?.detail?.id),
    {
      ready: rest.open,
      onError: (err) =>
        notification.error({
          message: err.message,
        }),
    }
  );

  const detailPromt = [
    {
      name: "Ургийн овог:",
      value: list?.data?.elderly.family_name,
    },
    {
      name: "Регистрийн дугаар:",
      value: list?.data?.elderly.rd,
    },
    {
      name: "Нас:",
      value: list?.data?.elderly.age,
    },
    {
      name: "Хүйс:",
      value: list?.data?.elderly.gender === 0 ? "Эрэгтэй" : "Эмэгтэй",
    },
    {
      name: "Гэрлэлтийн байдал:",
      value: list?.data?.elderly.marriage,
    },
    {
      name: "Ам бүл",
      value: list?.data?.elderly.family_count,
    },
    {
      name: "Хүүхдийн тоо:",
      value: list?.data?.elderly.children_count,
    },
    {
      name: "Асруулж байгаа шалтгаан:",
      value: list?.data?.elderly.reason,
    },
    {
      name: "Хөгжлийн бэрхшээлтэй эсэх:",
      value: list?.data?.elderly.is_disability ? "Тийм" : "Үгүй",
    },
    {
      name: "Онош, ХЧА-ын хувь:",
      value: list?.data?.elderly.disability_desc,
    },
    {
      name: "Аймаг / Нийслэл:",
      value: list?.data?.elderly?.address?.city?.name,
    },
    {
      name: "Сум /Дүүрэг:",
      value: list?.data?.elderly.address?.district?.name,
    },
    {
      name: "Баг / Хороо:",
      value: list?.data?.elderly?.address?.khoroo?.name,
    },
    {
      name: "Гудамж / Хороолол:",
      value: list?.data?.elderly?.address?.street,
    },
    {
      name: "Хашаа / Хаалганы дугаар:",
      value: list?.data?.elderly?.address?.description,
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

  const rightItems = [
    {
      key: "1",
      label: "Бичиг баримт",
      children: <Documents data={list?.data?.elderly} />,
    },
    {
      key: "2",
      label: "Хөгжлийн төлөвлөгөө",
      children: <CreatedDocument data={list?.data?.elderly} />,
    },
    {
      key: "3",
      label: "Эрүүл мэндийн тэмдэглэл",
      children: <HealthConditionDocument data={list?.data?.elderly} />,
    },
    {
      key: "4",
      label: "Тэмдэглэл",
      children: <Notes data={list?.data?.elderly} />,
    },
    {
      key: "5",
      label: "Үйл явдал",
      children: <HealthConditionDocument data={list?.data?.elderly} />,
      disabled: true,
    },
  ];

  return (
    <ModalForm
      open={rest.open}
      width={1330}
      title={
        <div className="flex items-center gap-4 px-1 py-2">
          <div className="text-base text-gray-800 font-semibold">
            {"Үйлчлүүлэгчийн дэлгэрэнгүй мэдээлэл"}
            {`(${rest?.detail?.elderly?.rd})`}
          </div>
          <div>
            <Badge
              color={getColor(rest?.detail?.movement_type as number)}
              title={
                (TransictionsStatus as { [key: string]: string })[
                  rest?.detail?.movement_type as number
                ]
              }
            />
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
      labelAlign="left"
      colProps={{
        span: 12,
      }}
      modalProps={{
        onCancel: rest.onCancel,
      }}
      submitter={{
        render: ({ submit }) => {
          return (
            <div className="flex items-center justify-end w-full px-5 border-t border-solid border-b-0 border-l-0 border-r-0 border-gray-300 pt-3">
              <div className="flex items-center gap-1">
                <Button
                  size="large"
                  className="w-1/2 text-sm flex items-center justify-center"
                  onClick={() => {
                    rest.setWaitModal(rest?.detail);
                  }}
                >
                  <IoMdCheckmark color="" size={15} className="mx-2" />
                  Мэдээлэл засах
                </Button>
                <Button
                  size="large"
                  className="text-sm flex items-center justify-center"
                  type="primary"
                  icon={<TbSwitchHorizontal size={15} />}
                  onClick={() => rest.setApproveModal(rest.detail)}
                >
                  Шилжилт хөдөлгөөн хийх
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
            last_name={rest?.detail?.elderly?.last_name}
            first_name={rest?.detail?.elderly?.first_name}
            avatar={rest?.detail?.elderly?.profile?.physical_path}
          />
        </div>
        <div className="w-[65%]">
          <RightDetail items={rightItems} />
        </div>
      </div>
    </ModalForm>
  );
};
