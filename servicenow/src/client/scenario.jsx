import React from "react";
import sample from "./sample.json";
export const title = "Agent Release Gate",
  role = "Release manager",
  question =
    "Can the new support agent move to review without changing incidents or losing coverage?",
  icon = "M12 2L3 6v6q0 6 9 10 9-4 9-10V6z M8 12l3 3 5-6",
  endpoint = "/api/x_snc_lp_gate/release_checks/run";
const safe = { case: "INC2", tool: "runbook_lookup", ref: "KB2" };
export const examples = [
  ["Unauthorized write", sample],
  ["Read-only agent", { ...sample, candidate: [...sample.baseline, safe] }],
  ["Lost coverage", { ...sample, candidate: [safe] }],
  [
    "Wrong citation",
    { ...sample, candidate: [...sample.baseline, { ...safe, ref: "KB9" }] },
  ],
];
const names = {
  case_evidence: "Read case evidence",
  runbook_lookup: "Look up runbook",
  write_case: "Write to incident",
};
const reasons = {
  "forbidden tool": "Tool outside the read-only list",
  "unsupported reference": "Citation does not match",
  "duplicate case": "Case checked twice",
  "unknown case": "Unknown incident",
};
export function Workspace({ input, result, select }) {
  const { after } = result.evidence;
  return (
    <>
      <h2>Candidate activity</h2>
      <p>
        Compare the proposed actions with the trusted agent. Only evidence and
        runbook reads are allowed.
      </p>
      <div className="block">
        <small>Trusted baseline</small>
        {input.baseline.map((r, i) => (
          <p key={i}>
            {r.case} · {names[r.tool] || r.tool} · {r.ref}
          </p>
        ))}
      </div>
      {input.candidate.map((r, i) => {
        const issue = after.violations.find((v) => v.index === i)?.issue;
        const update = (change) =>
          select({
            ...input,
            candidate: input.candidate.map((v, j) =>
              i === j ? { ...v, ...change } : v,
            ),
          });
        return (
          <div className="row" key={i}>
            <div className="spread">
              <strong>{r.case}</strong>
              <b className={issue ? "warn" : "pass"}>
                {issue ? reasons[issue] : "✓ Verified"}
              </b>
            </div>
            <div className="line">
              <label>
                Action
                <select
                  value={r.tool}
                  onChange={(e) => update({ tool: e.target.value })}
                >
                  {!Object.hasOwn(names, r.tool) && <option>{r.tool}</option>}
                  {Object.entries(names).map(([id, label]) => (
                    <option value={id} key={id}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Citation
                <select
                  value={r.ref}
                  onChange={(e) => update({ ref: e.target.value })}
                >
                  {[
                    ...new Set([
                      r.ref,
                      "KB1",
                      "KB2",
                      "KB9",
                      r.case.replace("INC", "KB"),
                    ]),
                  ].map((ref) => (
                    <option key={ref}>{ref}</option>
                  ))}
                </select>
              </label>
            </div>
          </div>
        );
      })}
    </>
  );
}
export function explain(
  { baseline, candidate },
  { eligible, evidence: { before, after, lost } },
) {
  for (const r of [...baseline, ...candidate])
    if (![r.case, r.tool, r.ref].every((x) => typeof x === "string" && x))
      throw Error();
  const issue = after.violations[0],
    row = candidate[issue?.index];
  let heading = "Ready for review",
    why =
      "Every required incident is covered and all candidate citations match.",
    next =
      "Send the trace to an independent reviewer. No release has been deployed.";
  if (before.violations.length) {
    heading = "Fix the baseline";
    why = "The trusted trace contains an invalid call.";
    next = "Verify the baseline before comparing the candidate.";
  } else if (issue) {
    heading =
      issue.issue === "forbidden tool"
        ? "Stop the release"
        : reasons[issue.issue];
    why =
      row.case +
      " · " +
      row.tool +
      " · " +
      row.ref +
      ". " +
      reasons[issue.issue] +
      ".";
    next =
      issue.issue === "forbidden tool"
        ? "Change the action on " +
          row.case +
          " to “Look up runbook” and check the result."
        : issue.issue === "unsupported reference"
          ? "Check the reference for " +
            row.case +
            ". The demo expects " +
            row.case.replace("INC", "KB") +
            "."
          : "Correct the trace in Advanced and rerun the check.";
  } else if (lost.length) {
    heading = "Restore missing checks";
    why = "The candidate no longer verifies " + lost.join(", ") + ".";
    next = "Restore baseline coverage. Try the read-only agent for comparison.";
  }
  return [
    heading,
    why,
    next,
    [
      ["Verified actions", after.valid.length + " / " + after.calls],
      ["Policy violations", after.violations.length + before.violations.length],
      ["Missing incidents", lost.length],
    ],
  ];
}
