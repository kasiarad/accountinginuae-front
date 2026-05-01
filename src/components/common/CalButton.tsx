interface Props {
  className?: string;
  children: React.ReactNode;
}

export default function CalButton({ className, children }: Props) {
  return (
    <button
      className={className}
      data-cal-link="justmovedubai/accounting-in-uae"
      data-cal-namespace="accounting-in-uae"
      data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'
      type="button"
    >
      {children}
    </button>
  );
}
