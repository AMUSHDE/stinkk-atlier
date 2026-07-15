import React from 'react';
import SignupForm from '../../../components/forms/SignupForm';
import { PageTransition } from '../../../components/layout/PageTransition';

const SignupPage = () => {
  return (
    <PageTransition>
      <div className="container auth-card">
        <h2 className="auth-title">Create Your Account</h2>
        <p>Join the STINKK ATELIER community and redefine your style.</p>
        <SignupForm />
      </div>
    </PageTransition>
  );
};

export default SignupPage;