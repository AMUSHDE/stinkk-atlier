import React from 'react';

const SettingsPage = () => {
  return (
    <div className="settings-container">
      <h1 className="settings-title">Account Settings</h1>
      <form className="settings-form">
        <label className="settings-label">
          Email
          <input type="email" name="email" className="settings-input" required />
        </label>
        <label className="settings-label">
          Password
          <input type="password" name="password" className="settings-input" required />
        </label>
        <button type="submit" className="settings-button">Update Settings</button>
      </form>
    </div>
  );
};

export default SettingsPage;