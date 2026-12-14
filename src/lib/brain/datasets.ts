import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

export type DatasetCard = {
  schema: string;
  version: string;
  indexVersion: string;
  generatedAt: string;
  description: string;
  licensePolicy: {
    allowed: string[];
    blocked: string[];
    skippedForLicense: number;
  };
  licenseCounts: Record<string, number>;
  datasets: {
    id: string;
    file: string;
    format: string;
    count: number;
    schema: Record<string, string>;
  }[];
};

function datasetsRoot() {
  return join(process.cwd(), "data", "brain-datasets");
}

let cachedCard: DatasetCard | null | undefined;

export function loadDatasetCard(): DatasetCard | null {
  if (cachedCard !== undefined) return cachedCard;
  const path = join(datasetsRoot(), "card.json");
  if (!existsSync(path)) {
    cachedCard = null;
    return null;
  }
  cachedCard = JSON.parse(readFileSync(path, "utf8")) as DatasetCard;
  return cachedCard;
}

export function listDatasets() {
  const card = loadDatasetCard();
  if (!card) return null;
  return {
    version: card.version,
    indexVersion: card.indexVersion,
    generatedAt: card.generatedAt,
    description: card.description,
    licensePolicy: card.licensePolicy,
    licenseCounts: card.licenseCounts,
    datasets: card.datasets.map((dataset) => ({
      id: dataset.id,
      format: dataset.format,
      count: dataset.count,
      schema: dataset.schema,
      cardUrl: `/api/v1/datasets/${dataset.id}`,
      downloadUrl: `/api/v1/datasets/${dataset.id}/download`,
    })),
  };
}

export function getDataset(id: string) {
  const card = loadDatasetCard();
  if (!card) return null;
  const dataset = card.datasets.find((item) => item.id === id);
  if (!dataset) return null;
  return {
    card: {
      version: card.version,
      indexVersion: card.indexVersion,
      generatedAt: card.generatedAt,
      description: card.description,
      licensePolicy: card.licensePolicy,
      licenseCounts: card.licenseCounts,
    },
    dataset,
  };
}

export function readDatasetFile(id: string): { body: string; file: string; count: number } | null {
  const found = getDataset(id);
  if (!found) return null;
  const path = join(datasetsRoot(), found.dataset.file);
  if (!existsSync(path)) return null;
  return {
    body: readFileSync(path, "utf8"),
    file: found.dataset.file,
    count: found.dataset.count,
  };
}

export function resetDatasetCache() {
  cachedCard = undefined;
}
