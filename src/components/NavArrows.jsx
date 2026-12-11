export default function NavArrows({ onPrev, onNext }) {
  return (
    <>
      <button type="button" className="arrow glass prev" aria-label="Previous garment" onClick={onPrev}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 18 9 12l6-6" />
        </svg>
      </button>
      <button type="button" className="arrow glass next" aria-label="Next garment" onClick={onNext}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>
    </>
  );
}
