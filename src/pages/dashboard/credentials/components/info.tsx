import { Flex, Typography } from "antd";
import { IfCondition } from "components/condition";
import { AccreditationStatus } from "config";
import { Accreditation } from "service/accreditation/types";
import { dateFormat } from "utils/index";

type Props = {
  data?: Accreditation;
};

export const Info = ({ data }: Props) => {
  return (
    <Flex align="center" gap={24}>
      <IfCondition
        condition={data?.status !== AccreditationStatus.Temprary}
        whenTrue={
          <Typography.Text className="text-sm text-scale-700  whitespace-nowrap">
            Илгээсэн:{" "}
            <span className="font-semibold">
              {dateFormat(data?.updated_at)}
            </span>
          </Typography.Text>
        }
        whenFalse={
          <Typography.Text className="text-sm  text-scale-700">
            Хадгалсан:
            <span className="font-semibold">
              {dateFormat(data?.updated_at)}
            </span>
          </Typography.Text>
        }
      />

      <IfCondition
        condition={
          data?.status !== AccreditationStatus.Temprary &&
          data?.status !== AccreditationStatus.SentRequest
        }
        whenTrue={
          <Typography.Text className="text-sm  text-scale-700  whitespace-nowrap">
            Шийдвэрлэсэн:{" "}
            {data?.status === AccreditationStatus.Approved ? (
              <span className="font-semibold">
                {dateFormat(data?.approved_date)}
              </span>
            ) : (
              <span className="font-semibold">
                {dateFormat(data?.updated_at)}
              </span>
            )}
          </Typography.Text>
        }
      />
    </Flex>
  );
};
