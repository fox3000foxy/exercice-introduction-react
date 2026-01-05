
const LoadingSpinner = (): React.JSX.Element => {
  return (
    <div style={{ textAlign: 'center', padding: '2rem' }}>
      <div className="spinner"></div>
      <p style={{ marginTop: '1rem', color: 'var(--text-secondary)' }}>
        Loading...
      </p>
    </div>
  );
};

export default LoadingSpinner;
