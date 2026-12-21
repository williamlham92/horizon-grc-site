import { ButtonLink, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="py-24">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-deep">404</p>
      <h1 className="mt-3 text-4xl font-extrabold tracking-tight">This page could not be found.</h1>
      <p className="mt-4 max-w-xl text-muted">The page may have moved. Return home or contact us if you were looking for a specific resource.</p>
      <div className="mt-8 flex gap-3">
        <ButtonLink href="/">Back to home</ButtonLink>
        <ButtonLink href="/contact/" variant="secondary">
          Contact
        </ButtonLink>
      </div>
    </Container>
  );
}
