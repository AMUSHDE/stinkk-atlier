import React from 'react';
import ContactForm from '../../components/forms/ContactForm';
import { PageTransition } from '../../components/layout/PageTransition';

const ContactPage = () => {
  return (
    <PageTransition>
      <main className="container mx-auto py-16">
        <h1 className="text-4xl font-bold text-primary-text mb-8">Contact Us</h1>
        <p className="text-secondary-text mb-6">
          We would love to hear from you. Please fill out the form below for any inquiries or feedback.
        </p>
        <ContactForm />
      </main>
    </PageTransition>
  );
};

export default ContactPage;