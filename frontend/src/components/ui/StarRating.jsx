export default function StarRating({
  rating,
  max = 5,
  size = 20,
  interactive = false,
  onChange,
}) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: max }).map((_, i) => {
        const filled = i < Math.round(rating);
        return (
          <button
            key={i}
            type="button"
            disabled={!interactive}
            onClick={() => interactive && onChange?.(i + 1)}
            className={`transition-transform ${
              interactive ? "hover:scale-125 cursor-pointer" : "cursor-default"
            }`}
            style={{ fontSize: size }}
            aria-label={`${i + 1} star`}
          >
            <span className={filled ? "text-yellow-400" : "text-gray-200"}>
              ★
            </span>
          </button>
        );
      })}
    </div>
  );
}
