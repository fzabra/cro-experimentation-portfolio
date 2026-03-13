type ReviewStarsProps = {
  rating: number;
  reviewCount: number;
};

const ReviewStars = ({ rating, reviewCount }: ReviewStarsProps) => {
  const fullStars = Math.round(rating);

  return (
    <div className="flex items-center gap-2 text-sm text-slate-600">
      <span className="text-amber-500">{'★'.repeat(fullStars)}{'☆'.repeat(5 - fullStars)}</span>
      <span>
        {rating.toFixed(1)} ({reviewCount} reviews)
      </span>
    </div>
  );
};

export default ReviewStars;
