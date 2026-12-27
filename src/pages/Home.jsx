import { useState } from 'react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import styles from '../App.module.css';
import { useSEO } from '../utils/useSEO';
import HomeHeroSection from './home/HomeHeroSection';
import HomeWhyUsSection from './home/HomeWhyUsSection';
import HomeHowItWorksSection from './home/HomeHowItWorksSection';
import HomeTrainingSection from './home/HomeTrainingSection';
import HomeConsultingSection from './home/HomeConsultingSection';
import HomeContactSection from './home/HomeContactSection';
import { validateProposalForm } from '../utils/contactValidation';

const GOOGLE_FORM_ENDPOINT = 'https://docs.google.com/forms/d/e/1FAIpQLScCMAq3tRyxuu97GMmPlJv2RwvODpCGa0pZbiDyWG-MDrBMnA/formResponse';
const EMPTY_PROPOSAL_FORM = {
  name: '',
  email: '',
  company: '',
  teamSize: '',
  workshopOfInterest: '',
  budgetRange: '',
  message: '',
};

function Home() {
  useSEO({
    title: 'Enterprise Azure and AI Training',
    description: 'We help organizations build lasting Azure and AI skills. Every engagement is planned around your team\'s tools, skill level and business goals.',
    path: '/'
  });
  const [formData, setFormData] = useState(EMPTY_PROPOSAL_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const navbarHeight = 80;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - navbarHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setSubmitStatus(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validation = validateProposalForm(formData);
    if (validation.error) {
      setSubmitStatus({ type: 'error', message: validation.error });
      return;
    }

    const message = [
      `Name: ${validation.values.name}`,
      `Work email: ${validation.values.email}`,
      `Company: ${validation.values.company}`,
      `Team size: ${validation.values.teamSize}`,
      `Workshop of interest: ${validation.values.workshopOfInterest}`,
      `Budget range: ${validation.values.budgetRange}`,
      `Message: ${validation.values.message}`,
    ].join('\n');

    const payload = new URLSearchParams({
      'entry.1207403898': validation.values.name,
      'entry.1186975992': validation.values.email,
      'entry.2090133804': message,
    });

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      await fetch(GOOGLE_FORM_ENDPOINT, {
        method: 'POST',
        mode: 'no-cors',
        body: payload,
      });
      setFormData({ ...EMPTY_PROPOSAL_FORM });
      setSubmitStatus({ type: 'success', message: 'Your request was sent. We’ll follow up by email.' });
    } catch {
      setSubmitStatus({ type: 'error', message: 'We couldn’t send your request. Please check your connection and try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRequestScopingCall = () => {
    scrollToSection('contact');
  };

  const handleViewWorkshops = (e) => {
    e.preventDefault();
    scrollToSection('workshops');
  };

  return (
    <div className={styles.appContainer}>
      <Navigation />
      <HomeHeroSection
        onRequestScopingCall={handleRequestScopingCall}
        onViewWorkshops={handleViewWorkshops}
      />
      <HomeTrainingSection onRequestScopingCall={handleRequestScopingCall} />
      <HomeHowItWorksSection />
      <HomeWhyUsSection />
      <HomeConsultingSection onBookScopingCall={handleRequestScopingCall} />
      <HomeContactSection
        formData={formData}
        isSubmitting={isSubmitting}
        submitStatus={submitStatus}
        onChange={handleChange}
        onSubmit={handleSubmit}
      />
      <Footer />
    </div>
  );
}

export default Home;
