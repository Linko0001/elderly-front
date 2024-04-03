import { Flex } from "antd";
import { CustomDashboardCard } from "components/card";
import { CareCenterDetail } from "service/dashboard/types";

type Props = {
  data?: CareCenterDetail;
  loading?: boolean;
};
export const Donation = ({ data, loading }: Props) => {
  const cash = data?.care_center.donation.cash_amount || 0;
  const other = data?.care_center.donation.other_amount || 0;
  const total = cash + other;

  return (
    <CustomDashboardCard
      title="Хандив (сая.төг)"
      className="bg-white"
      loading={loading}
    >
      <Flex justify="space-between" align="flex-end" className="w-full">
        <div className="text-gray-900 text-[30px] font-semibold">{total}</div>

        <div className="space-y-2 w-3/5 text-right">
          <div className="space-y-1">
            <div className="text-gray-900 font-semibold text-sm">
              Мөнгөн хандив
            </div>
            <Flex className="h-4" gap={10} justify="end">
              <div>{cash}</div>
              <div
                className="bg-[#69C0FF] h-4"
                style={{
                  width: `${(cash / total) * 100}%`,
                }}
              />
            </Flex>
          </div>
          <div className="space-y-1">
            <div className="text-gray-900 font-semibold text-sm">Бусад</div>

            <Flex className="h-4" justify="end" gap={10}>
              <div>{other}</div>
              <div
                className="bg-[#FF7875] h-4"
                style={{
                  width: `${(other / total) * 100}%`,
                }}
              />
            </Flex>
          </div>
        </div>
      </Flex>
    </CustomDashboardCard>
  );
};
