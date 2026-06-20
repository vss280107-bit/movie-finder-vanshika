interface LoadingProps {
  message?: string;
}

export default function Loading({ message = "Loading movies..." }: LoadingProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4">
      <div className="relative w-14 h-14">
        <div className="absolute inset-0 border-4 border-zinc-800 rounded-full" />
        <div className="absolute inset-0 border-4 border-transparent border-t-amber-400 rounded-full animate-spin" />
      </div>
      <p className="text-zinc-400 text-sm tracking-wide">{message}</p>
    </div>
  );
}
