interface TrustBadgeProps {
  icon: React.ReactNode;
  label: string;
  description?: string;
}

export default function TrustBadge({ icon, label, description }: TrustBadgeProps) {
  return (
    <div className="flex flex-col items-center text-center p-4">
      <div className="w-12 h-12 bg-brand-blue/10 rounded-full flex items-center justify-center mb-3 text-brand-blue">
        {icon}
      </div>
      <h3 className="font-semibold text-ink-heading mb-1">{label}</h3>
      {description && (
        <p className="text-sm text-ink-body">{description}</p>
      )}
    </div>
  );
}
