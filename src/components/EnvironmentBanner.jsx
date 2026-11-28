function EnvironmentBanner() {
  const appName = import.meta.env.VITE_APP_NAME;
  const environment = import.meta.env.VITE_APP_ENV;

  return (
    <div className="environment-banner">
      🐾 {appName} | Environment: {environment}
    </div>
  );
}

export default EnvironmentBanner;