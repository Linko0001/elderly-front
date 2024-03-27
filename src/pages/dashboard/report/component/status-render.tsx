import Add from "assets/icons/report/add.svg";
import Correct from "assets/icons/report/correct.svg";
import Info from "assets/icons/report/info.svg";
import None from "assets/icons/report/none.svg";
import Repeat from "assets/icons/report/repeat.svg";
import Warning from "assets/icons/report/warning.svg";


const StatusRender = (status: number) => {
  let retVal = <img src={None} alt="None" />
  switch (status) {
    case 1:
      retVal = <img src={Correct} alt="correct" />
      break;
    case 2:
      retVal = <img src={Add} alt="Add" />
      break;
    case 3:
      retVal = <img src={Warning} alt="Warning" />
      break;
    case 4:
      retVal = <img src={Repeat} alt="Repeat" />
      break;
  }

  return <div className="flex justify-end">{retVal}</div>
}

export default StatusRender;
