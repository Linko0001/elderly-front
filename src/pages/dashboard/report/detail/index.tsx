import { IfCondition } from "components/condition";
import { useAtom } from "jotai";
import { useEffect } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { REPORT_CODE } from "service/report/types";
import { reportDetailForm } from "../store";
import { DonationList } from "./donation";
import { ExpenseList } from "./expense";
import { ReportDetailHeader } from "./header";
import { NormativeExpenseList } from "./normative-expense";
import { ReportOtherList } from "./other/list";
import { UnitedList } from "./united";

const ReportDetailtPage = () => {
  const [form, setForm] = useAtom(reportDetailForm);

  const { state } = useLocation();

  if (!state.report) return <Navigate to={"/dashboard/report"} />;

  useEffect(() => {
    setForm({
      ...form,
      reportMonth: state?.reportMonth,
      code: state?.code,
      reportParent: state?.report,
      isFirst: state?.isFirst,
      month: state?.month,
    });
  }, [state.report]);

  return (
    <div className="mt-6">
      <ReportDetailHeader />

      <IfCondition
        condition={form.code === REPORT_CODE.NORMATIVE_EXPENSE}
        whenTrue={<NormativeExpenseList />}
      />
      <IfCondition
        condition={form?.code === REPORT_CODE.DONATION}
        whenTrue={<DonationList />}
      />
      <IfCondition
        condition={form?.code === REPORT_CODE.EXPENSE}
        whenTrue={<ExpenseList />}
      />
      <IfCondition
        condition={form?.code === REPORT_CODE.UNITED}
        whenTrue={<UnitedList />}
      />
      <IfCondition condition={!form?.code} whenTrue={<ReportOtherList />} />
    </div>
  );
};
export default ReportDetailtPage;
