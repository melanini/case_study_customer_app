import type { PolicySummary, WellbeingCredit } from "@/lib/domain/types";

export type CoverageLookupResult =
  | {
      status: "covered";
      title: string;
      description: string;
      under: string;
    }
  | {
      status: "not-covered";
      title: string;
      description: string;
      indicativeAddonChfPerMonth: number;
      requestNote: string;
    };

function tokenize(raw: string): string[] {
  return raw
    .toLowerCase()
    .replace(/[^a-z0-9]+/gi, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 3);
}

function matchesTokens(tokens: string[], corpus: string): boolean {
  const c = corpus.toLowerCase();
  return tokens.some((t) => c.includes(t));
}

function hashString(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h << 5) - h + s.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

export function indicativeAddonPriceChfPerMonth(query: string): number {
  const h = hashString(query.trim().toLowerCase());
  return 18 + (h % 34);
}

export function lookupPolicyCoverage(
  query: string,
  policies: PolicySummary[],
  wellbeingCredits: WellbeingCredit[],
): CoverageLookupResult | null {
  const raw = query.trim();
  if (!raw) return null;

  const tokens = tokenize(raw);
  if (tokens.length === 0) {
    return {
      status: "not-covered",
      title: "Try a longer search",
      description: "Add a few letters (for example “boiler”, “tow”, or “physio”) so we can match your policy wording.",
      indicativeAddonChfPerMonth: indicativeAddonPriceChfPerMonth(raw),
      requestNote: "Illustrative monthly add-on before tax; final price depends on underwriting.",
    };
  }

  for (const credit of wellbeingCredits) {
    const blob = `${credit.label} ${credit.detail} ${credit.category}`;
    if (matchesTokens(tokens, blob)) {
      return {
        status: "covered",
        title: `${credit.label} is included`,
        description: credit.detail,
        under: "Your wellbeing credits",
      };
    }
  }

  for (const policy of policies) {
    const typeBlob = `${policy.coverageType} ${policy.summary} ${policy.limit}`;
    if (matchesTokens(tokens, typeBlob)) {
      return {
        status: "covered",
        title: `${policy.coverageType} may apply`,
        description: policy.summary,
        under: policy.coverageType,
      };
    }
    for (const topic of policy.topics) {
      const blob = `${topic.label} ${topic.blurb} ${topic.legendLabel}`;
      if (matchesTokens(tokens, blob)) {
        return {
          status: "covered",
          title: `${topic.label} is covered`,
          description: topic.blurb,
          under: policy.coverageType,
        };
      }
    }
  }

  return {
    status: "not-covered",
    title: "Not on your current policy",
    description: `We could not match “${raw}” to your bundled home, motor, or wellbeing credits. You can still request it as an optional add-on.`,
    indicativeAddonChfPerMonth: indicativeAddonPriceChfPerMonth(raw),
    requestNote: "Illustrative monthly add-on before tax; final price depends on underwriting.",
  };
}
