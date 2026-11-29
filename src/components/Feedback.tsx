type FeedbackProps = {
  loading?: boolean;
  error?: string;
  onRetry?: () => void;
  empty?: boolean;
  emptyMessage?: string;
};

export default function Feedback({
  loading = false,
  error = "",
  onRetry,
  empty = false,
  emptyMessage = "Data belum tersedia."
}: FeedbackProps) {
  if (loading) {
    return (
      <div className="feedback">
        <p>Memuat data film...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="feedback">
        <h2>Terjadi Kesalahan</h2>
        <p>{error}</p>

        {onRetry && (
          <button
            className="button gold"
            onClick={onRetry}
            type="button"
          >
            Coba Lagi
          </button>
        )}
      </div>
    );
  }

  if (empty) {
    return (
      <div className="feedback">
        <h2>Belum Ada Data</h2>
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return null;
}