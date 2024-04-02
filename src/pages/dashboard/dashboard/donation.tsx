interface DonationProps {
  amount: number;
  percent: number;
  cash_amount: number;
  other_amount: number;
}

const Donation = ({
  amount,
  percent,
  cash_amount,
  other_amount,
}: DonationProps) => {
  //   const maxWith = calculatePercentage(cash_amount, other_amount);
  const cashWith =
    cash_amount === 0
      ? 0
      : cash_amount > other_amount
      ? 100
      : (cash_amount / other_amount) * 100;
  const otherWith =
    other_amount === 0
      ? 0
      : cash_amount > other_amount
      ? (other_amount / cash_amount) * 100
      : 100;
  return (
    <div>
      <div className="grid grid-cols-2 items-end">
        <p className=" text-3xl font-semibold text-[#144E5A]">
          {amount}{" "}
          <span className=" text-[#00B42A] text-xs font-medium">
            {percent}%
          </span>
        </p>
        <div className="flex flex-col items-end">
          <div className="flex flex-col items-end">
            <p>Мөнгөн хандив</p>
            <div className="flex items-center gap-2">
              <p>{cash_amount}</p>
              <div>
                <div
                  style={{
                    width: `${cashWith}%`,
                    height: "6px",
                    backgroundColor: "#00B42A",
                  }}
                ></div>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <p>Бусад</p>
            <div className="flex items-center gap-2">
              <p>{other_amount}</p>
              <div>
                <div
                  style={{
                    width: `${otherWith}%`,
                    height: "6px",
                    backgroundColor: "#00B42A",
                  }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Donation;
