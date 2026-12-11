import PublicLayout from "@/components/layout/PublicLayout";
import HeroSection from "@/components/home/HeroSection";
import NewArrivals from "@/components/home/NewArrivals";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import GalleryPreview from "@/components/home/GalleryPreview";
import VideoSection from "@/components/home/VideoSection";
import AboutPreview from "@/components/home/AboutPreview";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import ContactStrip from "@/components/home/ContactStrip";

export default function HomePage() {
  return (
    <PublicLayout>
      <HeroSection />
      <NewArrivals />
      <FeaturedProducts />
      <GalleryPreview />
      <VideoSection />
      <TestimonialsSection />
      <AboutPreview />
      <ContactStrip />
    </PublicLayout>
  );
}
