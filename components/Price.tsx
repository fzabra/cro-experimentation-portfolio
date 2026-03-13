type PriceProps = {
  amount: number;
  highlighted?: boolean;
  className?: string;
};

const Price = ({ amount, highlighted = false, className = '' }: PriceProps) => {
  return (
    <span
      data-exp-price="true"
      className={`font-semibold ${highlighted ? 'rounded bg-amber-100 px-2 py-1 text-amber-900' : 'text-slate-900'} ${className}`}
    >
      ${amount.toFixed(2)}
    </span>
  );
};

export default Price;
