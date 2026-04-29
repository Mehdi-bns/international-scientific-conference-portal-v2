import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function BackButton({ className = "" }) {
  const navigate = useNavigate();

  return (
    <button
      type="button"
      onClick={() => navigate(-1)}
      className={`inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 font-label text-sm font-semibold text-primary shadow-sm transition hover:bg-slate-50 ${className}`}
    >
      <ArrowLeft size={16} />
      Return
    </button>
  );
}
