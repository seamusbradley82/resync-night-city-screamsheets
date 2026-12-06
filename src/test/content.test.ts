import { describe, expect, it } from "vitest";
import { parseFreelancer } from "@/lib/content";
import { nextDelay, pickFace } from "@/components/site/SyncMasthead";

describe("@_Sync glitch", () => {
  it("winks 70% of the time, raises an eyebrow otherwise", () => {
    expect(pickFace(0.69)).toBe("[@_~]");
    expect(pickFace(0.7)).toBe("[@_o]");
  });
  it("fires about every 20s with ±40% jitter", () => {
    expect(nextDelay(0)).toBe(12_000);
    expect(nextDelay(1)).toBe(28_000);
  });
});

describe("freelancer files", () => {
  it("keeps stats as an ordered key/value list and clamps reputation to 0-10", () => {
    const f = parseFreelancer("x", "---\nhandle: X\nreputation: 14\nstats:\n  HP: 30\n  STR: 5\n---\nbody");
    expect(f.stats).toEqual([{ key: "HP", value: "30" }, { key: "STR", value: "5" }]);
    expect(f.reputation).toBe(10);
  });
});
