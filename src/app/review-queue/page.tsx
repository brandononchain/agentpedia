import type { Metadata } from "next";
import Link from "next/link";
import { ArticleFrame } from "@/components/article-frame";
import { Contents } from "@/components/contents";
import { reviewChecklist, reviewQueueEntries, reviewQueueSummary } from "@/lib/review-queue";
import { SITE_NAME, siteMeta } from "@/lib/site";

export const metadata: Metadata = siteMeta("/review-queue", {
  title: "Review queue",
  description: `Verified ${SITE_NAME} entries waiting for a named human review before Certified.`,
  keywords: ["Certified", "review queue", "Verified", SITE_NAME],
});

export default function ReviewQueuePage() {
  const entries = reviewQueueEntries();
  const summary = reviewQueueSummary();
  const policy = reviewChecklist.reviewerPolicy;

  return (
    <ArticleFrame
      title="Review queue"
      lede={`Verified entries waiting for a named human review. Approval is through the maintainer CLI or a pull request, not a public form.`}
      path="/review-queue"
      crumbs={[
        { href: "/", label: "Home" },
        { href: "/certification", label: "Certification" },
        { label: "Review queue" },
      ]}
    >
      <Contents
        items={[
          { id: "how", text: "How review works", depth: 2 },
          { id: "checklist", text: "Checklist", depth: 2 },
          { id: "queue", text: "Awaiting review", depth: 2 },
        ]}
      />
      <div className="wiki-prose">
        <section id="how">
          <h2>How review works</h2>
          <ol>
            <li>
              An entry reaches Verified when <code>tools/verify_checks.py</code> records a passing install probe and
              evals. The queue below lists those Verified certificates.
            </li>
            <li>
              A maintainer opens the checklist for an entry, reads the skill or agent, and reads the recorded run on{" "}
              <Link href="/certification">Certification</Link>.
            </li>
            <li>
              Approval is recorded with{" "}
              <code>
                python3 tools/review.py approve &lt;slug&gt; --reviewer {policy.namedHuman} --notes &quot;…&quot;
              </code>{" "}
              or by editing the certificate record in a pull request. The named reviewer is {policy.githubLogin}. This
              page is read-only.
            </li>
          </ol>
          <p>{policy.note}</p>
          <p>
            This build: {summary.listed} listed, {summary.verified} verified, {summary.certified} certified,{" "}
            {summary.awaiting} in the review queue.
          </p>
        </section>
        <section id="checklist">
          <h2>Checklist</h2>
          <p>Every Certified review should answer these five prompts in the notes.</p>
          <dl className="review-checklist">
            {reviewChecklist.items.map((item) => (
              <div key={item.id} className="review-checklist-item">
                <dt id={`check-${item.id}`}>{item.title}</dt>
                <dd>{item.prompt}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section id="queue">
          <h2>Awaiting review</h2>
          {entries.length === 0 ? (
            <p>No Verified entries are waiting. When checks pass, they appear here for {policy.namedHuman}.</p>
          ) : (
            <ul className="review-queue-list">
              {entries.map((entry) => (
                <li key={entry.id} id={entry.id}>
                  <p className="review-queue-title">
                    <Link href={entry.entryPath}>{entry.title}</Link>
                    <span className="quiet"> · {entry.id}</span>
                  </p>
                  <p className="quiet review-queue-meta">
                    {entry.grade ? `Audit ${entry.grade}. ` : ""}
                    Issued {entry.issuedAt}
                    {entry.ranAt ? `. Last check ${entry.ranAt.slice(0, 10)}` : ""}.
                  </p>
                  <p className="review-queue-links">
                    <Link href={entry.certPath}>Certificate</Link>
                    {" · "}
                    <a href={`#check-security`}>Checklist</a>
                    {" · "}
                    <Link href={entry.entryPath}>Entry</Link>
                  </p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </ArticleFrame>
  );
}
