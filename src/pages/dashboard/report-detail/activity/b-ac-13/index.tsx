import { useRequest } from "ahooks";
import { PageCard } from "components/card";
import { DocumentOnlyOffice } from "components/onlyoffice";
import { useAtom } from "jotai";
import { useEffect } from "react";
import reportDetail from "service/report-detail";
import { reportDetailForm } from "../../store";

export const BAC13List = () => {
  const [store] = useAtom(reportDetailForm);

  const fetch = useRequest(reportDetail.getAc13, {
    manual: true,
    onSuccess: (data) => {
      if (!data.is_generated) {
        create.run({
          ...store,
          is_first: store.isFirst,
          report_plan_id: store.plan?.report_plan_id,
        });
      }
    },
  });

  const create = useRequest(reportDetail.createAc13, {
    manual: true,
    onSuccess: (data) => {
      // fetch.refresh();
    },
  });

  useEffect(() => {
    fetch.run({
      ...store,
      is_first: store.isFirst,
      report_plan_id: store.plan?.report_plan_id,
    });
  }, [store]);

  return (
    <PageCard className="  rounded-2xl p-6">
      {fetch.data?.document_Key && (
        <DocumentOnlyOffice config={fetch.data?.only_offce_struct} />
      )}
    </PageCard>
  );
};
