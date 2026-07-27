export default function Logo({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="24" fill="#0E6E6A" />
      <path
        d="M24 8 L26 20 L37 25 L37 27.5 L26 25 L26 33 L30.5 36 L30.5 38 L24 36.5 L17.5 38 L17.5 36 L22 33 L22 25 L11 27.5 L11 25 L22 20 Z"
        fill="#F3F7F6"
      />
    </svg>
  );
}
