import { describe, expect, it } from "vitest";
import { caseStudies } from "@/content/case-studies";
import { WORK_GROUPS, inGroup, type WorkGroup } from "./groups";

const slugsIn = (g: WorkGroup) => caseStudies.filter((c) => inGroup(c.services, g)).map((c) => c.slug);

describe("work groups", () => {
  it("lists All first, then the visible service groups (Retention & SEO hidden)", () => {
    expect(WORK_GROUPS.map((g) => g.id)).toEqual(["all", "amazon"]);
  });
  it("puts every case study in All", () => {
    expect(slugsIn("all")).toEqual(caseStudies.map((c) => c.slug));
  });
  it("maps Amazon services", () => {
    expect(slugsIn("amazon")).toEqual(expect.arrayContaining(["hulkfit", "sinkliners", "bluestem"]));
  });
  it("maps email and SEO to Retention & SEO", () => {
    expect(inGroup(["email-marketing"], "retention")).toBe(true);
    expect(inGroup(["seo"], "retention")).toBe(true);
  });
  it("excludes studies with no service in the group", () => {
    expect(slugsIn("amazon")).not.toContain("revival");
    expect(slugsIn("retention")).not.toContain("hulkfit");
  });
});
