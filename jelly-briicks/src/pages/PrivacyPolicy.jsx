import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import SplitText from '../components/SplitText';

export default function PrivacyPolicy() {
  return (
    <div className="bg-[#080808] text-white min-h-[100dvh] font-body pt-32 pb-24 px-8 md:px-20">
      <Helmet>
        <title>Privacy Policy | Jelly Briicks by Marutii Rocks</title>
        <meta
          name="description"
          content="Privacy Policy governing enquiry submissions, JELLY ESTIMATE material calculations, uploaded floor plans, and website analytics at Jelly Briicks by Marutii Rocks."
        />
      </Helmet>

      <div className="max-w-4xl mx-auto">
        <div className="text-[10px] tracking-[0.3em] text-jelly-rust font-bold uppercase mb-10">
          LEGAL &amp; DATA PRIVACY
        </div>
        <h1 className="font-display text-5xl md:text-7xl mb-12">
          <SplitText>Privacy Policy</SplitText>
        </h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="space-y-8 text-sm md:text-base text-white/65 font-light leading-relaxed"
        >
          <p>
            Jelly Briicks (by Marutii Rocks), operating in Nelamangala, Bengaluru, Karnataka, respects your privacy. This policy explains what information we collect when you request a material quotation or use JELLY ESTIMATE, and how it is handled.
          </p>

          <section className="border-t border-white/[0.08] pt-6">
            <h2 className="text-white font-display text-2xl mb-3">1. Enquiry &amp; Lead Data</h2>
            <p>
              When you submit a quotation request on our site, we collect your name, mobile/WhatsApp number, customer category, material selection, estimated quantities, site city/location, optional email/company name, and campaign attribution parameters (such as UTM source tags). We collect this strictly with your explicit consent to prepare material estimates, confirm delivery feasibility, and follow up on your enquiry.
            </p>
          </section>

          <section className="border-t border-white/[0.08] pt-6">
            <h2 className="text-white font-display text-2xl mb-3">2. Floor Plan Uploads &amp; Estimator Inputs</h2>
            <p>
              Files previewed inside JELLY ESTIMATE run locally in your browser session for dimension verification. We do not transmit personal addresses, phone numbers, or architectural drawings to advertising or third-party analytics platforms.
            </p>
          </section>

          <section className="border-t border-white/[0.08] pt-6">
            <h2 className="text-white font-display text-2xl mb-3">3. Analytics &amp; Advertising Attribution</h2>
            <p>
              We may record anonymized product selection and enquiry completion events to understand demand across product sizes and improve site performance. Personally identifiable inputs and street-level project drawings are masked from analytics events.
            </p>
          </section>

          <section className="border-t border-white/[0.08] pt-6">
            <h2 className="text-white font-display text-2xl mb-3">4. Contact &amp; Data Requests</h2>
            <p>
              To update or request deletion of an enquiry record, email us at{' '}
              <a href="mailto:jellybriicks@gmail.com" className="text-jelly-rust hover:underline">
                jellybriicks@gmail.com
              </a>{' '}
              or review our{' '}
              <Link to="/terms" className="text-jelly-rust hover:underline">
                Terms &amp; Conditions
              </Link>.
            </p>
          </section>
        </motion.div>
      </div>
    </div>
  );
}
