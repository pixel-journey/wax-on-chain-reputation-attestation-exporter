import { describe, expect, it } from "vitest";
import { claim, isMaxScore } from "./claim";

describe("isMaxScore", () => {
  it("is true only at 100", () => {
    expect(claim("alice", 100)).toEqual({ ok: true, claim: { subject: "alice", score: 100 } });
    expect(isMaxScore("alice", 100)).toEqual({ ok: true, max: true });
    expect(isMaxScore("alice", 0)).toEqual({ ok: true, max: false });
    expect(isMaxScore("alice", 101).ok).toBe(false);
  });
});
