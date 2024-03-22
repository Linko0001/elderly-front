import { ArrowRightOutlined, CloudDownloadOutlined } from "@ant-design/icons";
import { useRequest } from "ahooks";
import { Button, Card, Collapse, Tag, notification } from "antd";
import { CollapseProps } from "antd/lib";
import React, { useEffect } from "react";
import register_form from "service/registration-form";
import AC11A from "./new-and-returned/AC11A";
import AC11B from "./new-and-returned/AC11B";
import AC12 from "./new-and-returned/AC12";
import { IfCondition } from "components/condition";
import { RegisterFormStatus, RegisterFormStatusEnum } from "config";
import dayjs from "dayjs";
import SentAC11A from "./sent-and-approved/AC11A";
import SentAC11B from "./sent-and-approved/AC11B";
import SentAC12 from "./sent-and-approved/AC12";
import updateIcon from "assets/icons/updateIcon.svg";

const RegistrationForm: React.FC = () => {
  const [current, setCurrent] = React.useState("1");
  const [onSendRequest, setOnSendRequest] = React.useState(false);
  const [render, setRender] = React.useState(false);
  const [changeForm, setChangeForm] = React.useState("");

  const getColor = (status: number) => {
    switch (status) {
      case 1:
        return "blue";
      case 2:
        return "yellow";
      case 3:
        return "green";
      case 4:
        return "red";
      default:
        return "blue";
    }
  };

  const status = useRequest(register_form.getStatus, {
    manual: true,
    onError: (err) =>
      notification.error({
        message: err.message,
      }),
  });

  const run = () => {
    status.run();
  };

  const newAndReturnedItems: CollapseProps["items"] = [
    {
      key: "1",
      label: (
        <div className="text-lg font-semibold text-gray-7000 ml-4">
          Алхам 1 - Төрөлжсөн асрамжийн үйл ажиллагаа эрхэлдэг аж ауйн нэгж,
          байгууллагын мэдээ
        </div>
      ),
      children: <AC11A setCurrentAdd={setCurrent} />,
    },
    {
      key: "2",
      label: (
        <div className="text-lg font-semibold text-gray-7000 ml-4">
          Алхам 2 - Барилга байгууламжийн мэдээлэл
        </div>
      ),
      children: <AC11B setCurrentAdd={setCurrent} />,
    },
    {
      key: "3",
      label: (
        <div className="text-lg font-semibold text-gray-7000 ml-4">
          Алхам 3 - Төрөлжсөн асрамжийн үйл ажиллагаа эрхэлдэг аж ауйн нэгж,
          байгууллагын орлого, зарлага, хөрөнгийн мэдээ,
        </div>
      ),
      children: <AC12 setOnSendRequest={setOnSendRequest} />,
    },
  ];

  const sentAndApprovedItems: CollapseProps["items"] = [
    {
      key: "1",
      label: (
        <div className="text-lg font-semibold text-gray-7000 ml-4">
          Алхам 1 - Төрөлжсөн асрамжийн үйл ажиллагаа эрхэлдэг аж ауйн нэгж,
          байгууллагын мэдээ
        </div>
      ),
      // children: <AC11B setCurrentAdd={setCurrent} />,
      children: <SentAC11A />,
    },
    {
      key: "2",
      label: (
        <div className="text-lg font-semibold text-gray-7000 ml-4">
          Алхам 2 - Барилга байгууламжийн мэдээлэл
        </div>
      ),
      children: <SentAC11B />,
    },
    {
      key: "3",
      label: (
        <div className="text-lg font-semibold text-gray-7000 ml-4">
          Алхам 3 - Төрөлжсөн асрамжийн үйл ажиллагаа эрхэлдэг аж ауйн нэгж,
          байгууллагын орлого, зарлага, хөрөнгийн мэдээ,
        </div>
      ),
      children: <SentAC12 />,
    },
  ];

  const sendRequest = useRequest(register_form.sendRequest, {
    manual: true,
    onSuccess() {
      notification.success({
        message:
          "Таны мэдээллийг хүлээн авлаа. Баталгаажуулалт хийгдсэний дараа идэвхтэй болно.",
      });
    },
    onError(err) {
      notification.error({
        message: err.message,
      });
    },
  });

  useEffect(() => {
    run();
  }, [
    onSendRequest,
    render,
    status?.data?.status === RegisterFormStatusEnum.sent,
  ]);

  return (
    <div>
      <Card
        className={`mb-3 ${
          status?.data?.status === RegisterFormStatusEnum.rejected
            ? "bg-red-50 border-red-300"
            : ""
        }`}
        loading={sendRequest.loading}
      >
        <div className="flex justify-between items-center">
          <div className="flex flex-col gap-1">
            <p className="m-0 p-0 text-base font-semibold ">
              Төлөв:
              <Tag
                color={getColor(status?.data?.status as number)}
                className="ml-2"
              >
                <span className="text-sm text-[#black] font-normal">
                  {
                    (RegisterFormStatus as { [key: string]: string })[
                      status?.data?.status as number
                    ]
                  }
                </span>
              </Tag>
            </p>
            <p className="m-0 p-0">
              {(status?.data?.status === RegisterFormStatusEnum.saved ||
                status?.data?.status === RegisterFormStatusEnum.saved0) && (
                <span>Шинэчилсэн огноо:</span>
              )}
              {status?.data?.status === RegisterFormStatusEnum.approved && (
                <span>Батлагдсан огноо:</span>
              )}
              {status?.data?.status === RegisterFormStatusEnum.sent && (
                <span>Илгээсэн огноо:</span>
              )}
              {status?.data?.status === RegisterFormStatusEnum.rejected && (
                <span className="text-gray-600">
                  {status.data?.return_description}
                </span>
              )}
              {status?.data?.status === RegisterFormStatusEnum.rejected ? (
                ""
              ) : (
                <span className="font-semibold text-sm mr-2">
                  {dayjs(status?.data?.updated_at).format(
                    "YYYY-MM-DD HH:mm:ss"
                  )}
                </span>
              )}
            </p>
          </div>

          {(status?.data?.status === RegisterFormStatusEnum.saved ||
            status?.data?.status === RegisterFormStatusEnum.saved0 ||
            changeForm === "new") && (
            <Button
              size="large"
              type="primary"
              className={`flex items-center gap-2 ${
                status.data?.status === RegisterFormStatusEnum.sent
                  ? "hidden"
                  : ""
              }`}
              disabled={!onSendRequest}
              onClick={() => {
                setRender(!render);
                sendRequest.run();
                setChangeForm("");
              }}
            >
              Илгээх
              <ArrowRightOutlined rev={undefined} />
            </Button>
          )}

          {status?.data?.status === RegisterFormStatusEnum.sent && (
            <Button
              size="large"
              type="primary"
              className="flex items-center gap-2"
              onClick={sendRequest.run}
            >
              <CloudDownloadOutlined rev={undefined} size={20} />
              Татах
            </Button>
          )}

          {status?.data?.status === RegisterFormStatusEnum.rejected && (
            <Button
              size="large"
              type="primary"
              className={`flex items-center gap-2 ${
                changeForm === "new" ? "hidden" : ""
              }`}
              // className="flex items-center gap-2"
              onClick={() => {
                setChangeForm("new");
              }}
            >
              <img src={updateIcon} alt="update" />
              Шинэчлэх
            </Button>
          )}
        </div>
      </Card>

      <IfCondition
        condition={
          status?.data?.status === RegisterFormStatusEnum.saved ||
          status?.data?.status === RegisterFormStatusEnum.saved0 ||
          changeForm === "new"
        } // 0 is new
        whenTrue={
          <Collapse
            items={newAndReturnedItems}
            activeKey={current}
            onChange={(key) => {
              setCurrent(key as string);
            }}
            expandIconPosition="end"
            style={{ background: "red !important" }}
          />
        }
      />

      {changeForm === "" && (
        <IfCondition
          condition={
            status?.data?.status === RegisterFormStatusEnum.sent ||
            status?.data?.status === RegisterFormStatusEnum.approved ||
            status?.data?.status === RegisterFormStatusEnum.rejected
          } // Илгээсэн болон батлагдсан эсвэл татгазсан төлөвтэй байхад
          whenTrue={
            <Collapse
              items={sentAndApprovedItems}
              activeKey={current}
              onChange={(key) => {
                setCurrent(key as string);
              }}
              expandIconPosition="end"
              style={{ background: "red !important" }}
            />
          }
        />
      )}
    </div>
  );
};

export default RegistrationForm;
