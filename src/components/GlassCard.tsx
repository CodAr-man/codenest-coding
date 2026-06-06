interface GlassCardProps {
  className?: string;
}

export const GlassCard = ({ className = '' }: GlassCardProps) => {
  return (
    <div className={`glass-card flex flex-col justify-between p-5 ${className}`}>
      {/* Year tag */}
      <span
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: 14,
          color: 'rgba(255,255,255,0.5)',
          letterSpacing: '0.04em',
        }}
      >
        [ 2025 ]
      </span>

      {/* Headline */}
      <div>
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 18,
            fontWeight: 600,
            color: '#fff',
            lineHeight: 1.35,
            marginBottom: 8,
          }}
        >
          Taught by{' '}
          <em
            style={{
              fontFamily: "'Instrument Serif', serif",
              fontStyle: 'italic',
              fontWeight: 400,
              color: '#5ed29c',
            }}
          >
            Industry
          </em>{' '}
          Professionals
        </p>

        {/* Description */}
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: 11,
            color: 'rgba(255,255,255,0.5)',
            lineHeight: 1.55,
          }}
        >
          Real-world instructors with proven track records in top-tier tech companies.
        </p>
      </div>
    </div>
  );
};
