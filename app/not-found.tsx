import Link from "next/link";
import { Arrow } from "@/components/Arrow";

export default function NotFound() {
  return (
    <main className="not-found">
      <img src="/logo.svg" alt="MU Bali" width="599" height="207" />
      <h1>This page has drifted away</h1>
      <Link className="button button-blue" href="/">Return home <Arrow /></Link>
    </main>
  );
}
