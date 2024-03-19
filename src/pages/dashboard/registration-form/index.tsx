import { ArrowRightOutlined } from "@ant-design/icons";
import { useRequest } from "ahooks";
import { Button, Card, Collapse, notification } from "antd";
import { CollapseProps } from "antd/lib";
import React from "react";
import register_form from "service/registration-form";
import AC11A from "./AC11A";
import AC11B from "./AC11B";
import AC12 from "./AC12";

const RegistrationForm: React.FC = () => {
  const [current, setCurrent] = React.useState("1");
  const [onSendRequest, setOnSendRequest] = React.useState(false);

  const items: CollapseProps["items"] = [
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

  return (
    <div>
      <Card className="mb-3" loading={sendRequest.loading}>
        <div className="flex justify-between items-center">
          <div className="flex flex-col gap-1">
            <p className="m-0 p-0 text-base font-semibold">
              Төлөв :
              {(sendRequest.data as any)?.success
                ? " Илгээсэн"
                : " Илгээгээгүй"}
            </p>
            <p className="m-0 p-0">
              Шинэчилсэн огноо:
              <span className="font-semibold text-sm">{"2024-03-05"}</span>
            </p>
          </div>
          <Button
            size="large"
            type="primary"
            className="flex items-center gap-2"
            disabled={!onSendRequest}
            onClick={sendRequest.run}
          >
            Илгээх
            <ArrowRightOutlined rev={undefined} />
          </Button>
        </div>
      </Card>
      <Collapse
        items={items}
        activeKey={current}
        onChange={(key) => {
          setCurrent(key as string);
        }}
        expandIconPosition="end"
        style={{ background: "red !important" }}
      />
    </div>
  );
};

export default RegistrationForm;
