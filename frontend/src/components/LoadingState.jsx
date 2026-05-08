export default function LoadingState({ label = "Loading" }) {
  return (
    <div className="state-panel">
      <span className="loader" aria-hidden="true" />
      <p>{label}</p>
    </div>
  );
}
