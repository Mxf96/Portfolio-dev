"use client";
export default function PrintButton() {
  return (
    <button
      type="button"
      className="button primary"
      onClick={() => window.print()}
    >
      Imprimer / enregistrer en PDF <span aria-hidden="true">↓</span>
    </button>
  );
}