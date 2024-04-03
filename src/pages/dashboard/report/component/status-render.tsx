import Add from "assets/icons/report/add.svg";
import Correct from "assets/icons/report/correct.svg";
import None from "assets/icons/report/none.svg";
import Repeat from "assets/icons/report/repeat.svg";
import Warning from "assets/icons/report/warning.svg";
import { NavigateFunction } from "react-router-dom";

const StatusRender = (status: number, navigate?: NavigateFunction) => {
  let retVal = <img src={None} alt="None" />;
  switch (status) {
    case 1:
      retVal = <img src={Correct} alt="correct" />;
      break;
    case 2:
      retVal = (
        <img
          src={Add}
          alt="Add"
          className="cursor-pointer"
          onClick={() => navigate?.("/dashboard/report/23")}
        />
      );
      break;
    case 3:
      retVal = <img src={Warning} alt="Warning" />;
      break;
    case 4:
      retVal = <img src={Repeat} alt="Repeat" />;
      break;
  }

  return <div className="flex justify-end">{retVal}</div>;
};

export default StatusRender;
