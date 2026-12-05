const src = '/images/masjid-illustration.svg';

export function HeroImage() {
  return (
    <div className="w-full h-[240px] sm:h-[300px] rounded-[14px] bg-[var(--am-pastel)] border border-[#DCECE3] overflow-hidden">
      <img
        src={src}
        alt="Ilustrasi Masjid Al-Amanah"
        className="h-full w-full object-cover"
      />
    </div>
  );
}
