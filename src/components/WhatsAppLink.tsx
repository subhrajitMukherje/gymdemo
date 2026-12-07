import { waLink } from '@/business';

type Props = {
  label: string;
  message: string;
  className?: string;
  onClick?: () => void;
};

const icon = (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 shrink-0" aria-hidden="true">
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.8 14.02c-.24.68-1.42 1.31-1.95 1.35-.53.05-1.03.24-3.48-.72-2.95-1.16-4.79-4.22-4.94-4.42-.14-.2-1.17-1.56-1.17-2.98 0-1.42.74-2.12 1-2.41.27-.29.58-.36.78-.36h.56c.18 0 .42-.07.66.5.24.58.83 2.02.9 2.17.07.14.12.31.02.5-.1.2-.19.32-.38.53-.19.2-.31.34-.44.53-.15.19-.3.36-.14.65.15.29.68 1.12 1.45 1.81 1 .89 1.83 1.17 2.12 1.31.29.15.46.12.63-.07.17-.2.72-.84.92-1.13.19-.29.39-.24.65-.14.27.09 1.69.8 1.98.94.29.15.48.22.55.34.07.13.07.74-.17 1.42Z" />
  </svg>
);

export function WhatsAppLink({ label, message, className, onClick }: Props) {
  return (
    <a
      href={waLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={onClick}
    >
      {icon}
      {label && <span>{label}</span>}
    </a>
  );
}
