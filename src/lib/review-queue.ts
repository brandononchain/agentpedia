import checklistRaw from "../../data/review-checklist.json";
import { certificates, tierLabel, type CertificateDocument } from "@/lib/certificates";

export type ReviewChecklistItem = {
  id: string;
  title: string;
  prompt: string;
};

export type ReviewChecklist = {
  schema: string;
  version: number;
  reviewerPolicy: {
    namedHuman: string;
    githubLogin: string;
    note: string;
  };
  items: ReviewChecklistItem[];
};

export const reviewChecklist = checklistRaw as ReviewChecklist;

export type ReviewQueueEntry = {
  id: string;
  title: string;
  kind: "skill" | "agent";
  name: string;
  entryPath: string;
  certPath: string;
  issuedAt: string;
  ranAt: string | null;
  grade: string | null;
};

export function reviewQueueEntries(): ReviewQueueEntry[] {
  return certificates.certificates
    .filter((document) => isAwaitingReview(document))
    .map((document) => {
      const { payload } = document;
      return {
        id: payload.id,
        title: payload.subject.title,
        kind: payload.subject.kind,
        name: payload.subject.name,
        entryPath: payload.subject.entryPath,
        certPath: `/cert/${payload.id}`,
        issuedAt: payload.issuedAt,
        ranAt: payload.run.ranAt,
        grade: payload.audit?.grade ?? null,
      };
    })
    .sort((a, b) => a.title.localeCompare(b.title));
}

export function isAwaitingReview(document: CertificateDocument) {
  const { payload } = document;
  return (
    payload.claimedTier === "verified" &&
    payload.displayTier === "verified" &&
    payload.status === "active" &&
    payload.run.countsAsVerification &&
    !payload.review
  );
}

export function reviewQueueSummary() {
  const awaiting = reviewQueueEntries();
  return {
    awaiting: awaiting.length,
    verified: certificates.stats.verified,
    certified: certificates.stats.certified,
    listed: certificates.stats.listed,
    tierLabel,
  };
}
