export default function Disclaimer({ className = "" }: { className?: string }) {
  return (
    <p className={`text-[13px] [color:#807d72] leading-[1.6] ${className}`}>
      The AI Health Assistant is an educational organization and accountability tool. It is not a replacement for
      professional medical advice, diagnosis, or treatment. Talk with a qualified professional before making changes to
      your nutrition or exercise.
    </p>
  );
}
