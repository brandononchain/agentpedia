import { redirect } from "next/navigation";

/** Stable /entries path for “View all” CTAs; the A–Z index is the full listing. */
export default function EntriesIndexPage() {
  redirect("/az");
}
