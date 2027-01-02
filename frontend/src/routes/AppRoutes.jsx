import { Routes, Route, Navigate } from 'react-router-dom';
import HomePage from '../pages/HomePage';
import AboutPage from '../pages/AboutPage';
import ServicesPage from '../pages/ServicesPage';
import ServiceDetailPage from '../pages/ServiceDetailPage';
import CorporateConsultingPage from '../pages/CorporateConsultingPage';
import GovernmentConsultingPage from '../pages/GovernmentConsultingPage';
import IndustriesPage from '../pages/IndustriesPage';
import MethodologyPage from '../pages/MethodologyPage';
import AuditPage from '../pages/AuditPage';
import TrainingPage from '../pages/TrainingPage';
import PartnersPage from '../pages/PartnersPage';
import ClientsPartnersPage from '../pages/ClientsPartnersPage';
import ContactPage from '../pages/ContactPage';
import ReelsPage from '../pages/ReelsPage';
import ResourcesPage from '../pages/ResourcesPage';
import PlaceholderPage from '../pages/PlaceholderPage';

export default function AppRoutes() {
  return (
    <Routes>
      {/* 1. Home */}
      <Route path="/" element={<HomePage />} />

      {/* 2. About */}
      <Route path="/about" element={<AboutPage />} />

      {/* 3. Services Suite & Individual 18 Division Deep-Dives */}
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/services/:slug" element={<ServiceDetailPage />} />

      {/* 4. Practices Group */}
      <Route path="/corporate-consulting" element={<CorporateConsultingPage />} />
      <Route path="/government-consulting" element={<GovernmentConsultingPage />} />
      <Route path="/industries" element={<IndustriesPage />} />

      {/* 5. Approach & Audit Group */}
      <Route path="/methodology" element={<MethodologyPage />} />
      <Route path="/audit" element={<AuditPage />} />
      <Route path="/free-audit" element={<AuditPage />} />
      <Route path="/health-check" element={<AuditPage />} />
      <Route path="/questionnaire" element={<AuditPage />} />
      <Route path="/business-audit" element={<AuditPage />} />
      <Route path="/training" element={<TrainingPage />} />
      <Route path="/partners" element={<ClientsPartnersPage />} />
      <Route path="/clients" element={<ClientsPartnersPage />} />
      <Route path="/clients-and-partners" element={<ClientsPartnersPage />} />

      {/* 6. Video Reels & Ads Showcase */}
      <Route path="/reels" element={<ReelsPage />} />
      <Route path="/videos" element={<ReelsPage />} />

      {/* 7. Contact */}
      <Route path="/contact" element={<ContactPage />} />

      {/* 8. Dedicated Resources & QR Code Gateway (Redirects directly to Questionnaire) */}
      <Route path="/resources" element={<Navigate to="/questionnaire" replace />} />
      <Route path="/brochure" element={<ResourcesPage />} />

      {/* 404 Fallback */}
      <Route
        path="*"
        element={
          <PlaceholderPage
            title="404 - Page Not Found"
            category="Error"
            description="The requested page could not be found. Please navigate back to the home page or select an item from the navigation menu."
          />
        }
      />
    </Routes>
  );
}
