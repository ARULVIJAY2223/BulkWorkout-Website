import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Programs from './pages/Programs';
import PersonalTraining from './pages/PersonalTraining';
import Membership from './pages/Membership';
import BasicPlan from './pages/BasicPlan';
import FreePlan from './pages/FreePlan';
import ProfessionalPlan from './pages/ProfessionalPlan';
import PaymentPage from './pages/PaymentPage';
import Contact from './pages/Contact';
import Trainers from './pages/Trainers';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import FaqPage from './pages/FaqPage';
import AboutUs from './pages/AboutUs';
import SignupPage from './pages/SignupPage';
import LoginPage from './pages/LoginPage';
import ScrollToTop from './components/ScrollToTop';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/programs" element={<Programs />} />
        <Route path="/trainers" element={<Trainers />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/post" element={<BlogPost />} />
        <Route path="/programs/faq" element={<FaqPage />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/program/personal-training" element={<PersonalTraining />} />
        <Route path="/membership" element={<Membership />} />
        <Route path="/membership/basic-plan" element={<BasicPlan />} />
        <Route path="/membership/free-plan" element={<FreePlan />} />
        <Route path="/membership/professional-plan" element={<ProfessionalPlan />} />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-of-service" element={<TermsOfService />} />
      </Routes>
    </Router>
  );
}

export default App
