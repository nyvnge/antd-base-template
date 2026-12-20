export function Logo() {
  return (
    <svg
      width={28}
      height={28}
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      role="img"
    >
      <rect width={28} height={28} rx={8} fill="var(--ant-color-primary)" />
      <path
        d="M9 19V9h3.2l3.1 6.4L18.4 9H21v10h-2.4v-6.6l-2.9 6.6h-1.6l-2.9-6.6V19H9Z"
        fill="var(--shell-surface)"
      />
    </svg>
  );
}