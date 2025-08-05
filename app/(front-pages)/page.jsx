import MaintenancePopup from '@/components/MaintenancePopup'; // ← dodaj import

import RentFormSection from '@/components/pages/homepage/sections/RentFormSection';
import MainCategoriesSection from '@/components/pages/homepage/sections/MainCategoriesSection';
import HowToStepsSection from '@/components/pages/homepage/sections/HowToStepsSection';
import NewProductsSection from '@/components/pages/homepage/sections/NewProductsSection';
import DownloadApplicationSection from '@/components/general-sections/DownloadApplicationSection';
import ClientsReviewsSection from '@/components/general-sections/ClientsReviewsSection';
import CreateAccountPromoSection from '@/components/general-sections/CreateAccountPromoSection';

const HomePage = () => {
  return (
    <>
      <MaintenancePopup /> {/* ← dodany popup */}

      <RentFormSection />
      <MainCategoriesSection />
      <HowToStepsSection />
      <NewProductsSection />
      <DownloadApplicationSection />
      <ClientsReviewsSection />
      <CreateAccountPromoSection />
    </>
  );
}

export default HomePage;
