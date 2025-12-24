import Hero from '@/components/sections/Hero';
import PackageSection from '@/components/sections/PackageSection';
import TrustSection from '@/components/sections/TrustSection';

export default function HomePage() {
  return (
    <div className="pt-20">
      <Hero />
      <TrustSection />
      <PackageSection />
    </div>
  );
}
