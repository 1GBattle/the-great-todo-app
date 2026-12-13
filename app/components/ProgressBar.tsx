type ProgressBarProps = {
  progressValue: number;
  showTitle: boolean;
};

export default function ProgressBar({
  progressValue,
  showTitle,
}: ProgressBarProps) {
  const progress = Math.min(100, Math.max(0, progressValue));

  return (
    <div>
      <div className="flex justify-between">
        {showTitle ? (
          <p className="text-gray-500 text-sm">Progress</p>
        ) : (
          <div></div>
        )}
        <p className="font-bold text-lg">{progress}%</p>
      </div>
      <div
        className="h-3 mt-2 w-full overflow-hidden rounded-full bg-sky-100"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
      >
        <div
          className="h-full rounded-full bg-blue-500 transition-[width] duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
