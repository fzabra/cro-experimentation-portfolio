type ScarcityBadgeProps = {
  text?: string;
};

const ScarcityBadge = ({ text = 'Only 5 items left' }: ScarcityBadgeProps) => {
  return (
    <span
      data-exp-scarcity="true"
      className="inline-flex rounded-full bg-rose-100 px-3 py-1 text-xs font-medium text-rose-700"
    >
      {text}
    </span>
  );
};

export default ScarcityBadge;
