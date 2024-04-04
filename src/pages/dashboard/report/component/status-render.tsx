import Add from "assets/icons/report/add.svg";
import Correct from "assets/icons/report/correct.svg";
import None from "assets/icons/report/none.svg";
import Repeat from "assets/icons/report/repeat.svg";
import Warning from "assets/icons/report/warning.svg";
import Check from "assets/icons/report/check.svg";
import { REPORT_STATUS } from "service/report/types";
type Props = {
  status: number;
  navigate?: () => void;
  month: number;
};
const StatusRender = ({ status, navigate, month }: Props) => {
  const currentMonth = new Date().getMonth() + 1;
  const isDisabled = month < currentMonth;
  let retVal = <img src={None} alt="None" />;
  switch (status) {
    // case REPORT_STATUS.NOT_SENT:
    //   retVal = <img src={Correct} alt="Correct" />;
    //   break;
    case REPORT_STATUS.NOTIME_SUBMIT:
      retVal = <img src={None} alt="none" />;
      break;
    case REPORT_STATUS.AVAILABLE:
      retVal = (
        <img
          src={Add}
          alt="Add"
          className={`${!isDisabled && "cursor-pointer"}`}
          onClick={() => !isDisabled && navigate?.()}
        />
      );
      break;
    case REPORT_STATUS.LATE_SENT:
      retVal = <img src={Warning} alt="Warning" />;
      break;
    case REPORT_STATUS.SENT:
      retVal = <img src={Check} alt="Check" onClick={() => navigate?.()} />;
      break;
    case REPORT_STATUS.RETURNED:
      retVal = <img src={Repeat} alt="Repeat" />;
      break;
  }

  return <div className="flex justify-end">{retVal}</div>;
};

export default StatusRender;
