import { ArrowLink, Eyebrow } from "@/components/exhibition/shared";
export default function NotFound() {
  return (
    <main id="main" className="wrap not-found">
      <Eyebrow>404 / OUTSIDE THE INDEX</Eyebrow>
      <h1>No field notes here.</h1>
      <p>
        This page could not be found. Return to the index to keep exploring.
      </p>
      <ArrowLink href="/">Back to the index</ArrowLink>
    </main>
  );
}
