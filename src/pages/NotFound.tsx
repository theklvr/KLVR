import { More, Page } from "../components/blocks";

export default function NotFound() {
  return (
    <Page path="/404" bare>
      <section className="lost wrap"><h1>Page not found</h1><More to="/">Go to the homepage</More></section>
    </Page>
  );
}
