import { ArrowRightOutlined } from "@ant-design/icons";
import { useRequest } from "ahooks";
import { Button, Flex, notification } from "antd";
import { IfCondition } from "components/condition";
import { AccreditationStatus } from "config";
import { useState } from "react";
import { Link } from "react-router-dom";
import accreditation from "service/accreditation";
import { Accreditation } from "service/accreditation/types";
import { Detail } from "../detail";

type Props = {
  data?: Accreditation;
};

export const ActionRender = ({ data }: Props) => {
  const [detail, setDetail] = useState<Accreditation>();

  const fetchDetail = useRequest(accreditation.get, {
    manual: true,
    onSuccess: (data) => {
      setDetail(data);
    },
    onError: (err) =>
      notification.error({
        message: err.message,
      }),
  });

  const sendRequest = useRequest(accreditation.sendRequest, {
    manual: true,
    onSuccess: () => {
      notification.success({
        message: "Амжилттай хүсэлт илгээлээ",
      });
      fetch({} as any);
    },
    onError: (err) =>
      notification.error({
        message: err.message,
      }),
  });

  return (
    <>
      <Flex align="center" gap={24}>
        {/* Buttons */}
        {data?.status === AccreditationStatus.Temprary ? <Link to={`/dashboard/credentials/${data?.id}`}>
          <Button
            type="default"
            size="large"
            className=" text-gray-700 font-semibold"
          >
            Засварлах
          </Button>
        </Link> :
          <Link to={`/dashboard/credentials/view/${data?.id}`}>
            <Button
              type="default"
              size="large"
              className=" text-gray-700 font-semibold"
            >
              Дэлгэрэнгүй
            </Button>
          </Link>}
        <IfCondition
          condition={
            data?.status !== AccreditationStatus.Approved
          }
          whenTrue={
            <Button
              type="primary"
              size="large"
              onClick={() => sendRequest.run(data?.id || 0)}
            >
              {data?.status === AccreditationStatus.Rejected
                ? "Дахин илгээх"
                : "Хүсэлт илгээх"}
              <ArrowRightOutlined rev="" />
            </Button>
          }
        />
        <IfCondition
          condition={data?.status === AccreditationStatus.Approved}
          whenTrue={
            <Button
              type="primary"
              size="large"
              onClick={() => fetchDetail.run(data?.id || 0)}
            >
              Гэрчилгээ харах
            </Button>
          }
        />
      </Flex>

      <Detail
        data={detail}
        onCancel={() => {
          setDetail(undefined);
        }}
      />
    </>
  );
};
