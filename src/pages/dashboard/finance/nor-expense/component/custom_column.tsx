import { AiOutlineMinusCircle } from "react-icons/ai";
import dayjs from "dayjs"; // Import dayjs library
import { ArrowLeftOutlined } from "@ant-design/icons";
import { moneyFormat } from "utils/index";

interface CustomRendererProps {
  record: {
    months?: {
      name: string;
      amount: number;
    }[];
  };
  monthNumber: number;
}

export const CustomRenderer: React.FC<CustomRendererProps> = ({
  record,
  monthNumber,
}): any => {
  // Check if record has months and if the month at index 10 is not the current month
  const isNotCurrentMonth =
    record?.months &&
    parseInt(record.months[monthNumber].name) !== dayjs().month() + 1;

  // Check if the amount for the month at index 10 is 0
  const isAmountZero =
    record?.months && record?.months[monthNumber].amount === 0;

  if (isNotCurrentMonth) {
    // If it's not the current month, render accordingly
    return isAmountZero ? (
      <AiOutlineMinusCircle
        color="gray"
        size={22}
        className="flex items-center justify-center"
      />
    ) : (
      moneyFormat(record?.months && record.months[monthNumber].amount) + "₮"
    );
  } else {
    return isAmountZero ? (
      <ArrowLeftOutlined rev={undefined} />
    ) : (
      moneyFormat(record?.months && record.months[monthNumber].amount) + "₮"
    );
  }
};
