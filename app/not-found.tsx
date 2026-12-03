import Link from "next/link";
import PageIntro from "@/components/PageIntro";
export default function NotFound() {
  return (
    <>
      <PageIntro
        label="404 / PAGE INTROUVABLE"
        title="Page introuvable"
        description="Cette page n'existe pas ou a été déplacée."
      />
      <Link href="/" className="button primary">
        Retour à l'accueil
      </Link>
    </>
  );
}