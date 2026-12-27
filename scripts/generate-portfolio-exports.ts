import { publishArtifacts } from './artifacts';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const exports = new Map([
  ['docs/deliverables/GLOBAL_AI_POLICY_PORTFOLIO_PACK.md', 'public/downloads/global-ai-policy-portfolio-pack.md'],
  ['docs/deliverables/EXECUTIVE_DECISION_BRIEF.md', 'public/downloads/executive-brief.md'],
  ['docs/deliverables/POLICY_REFRESH_2026-08-06.md', 'public/downloads/policy-refresh-2026-08-06.md'],
  ['docs/deliverables/POLICY_MEMO_HUMAN_OVERSIGHT_AND_DISCLOSURE.md', 'public/downloads/policy-memo-human-oversight-and-disclosure.md'],
  ['docs/deliverables/GLOBAL_AI_POLICY_INTELLIGENCE_BRIEF_2026-08-06.md', 'public/downloads/global-ai-policy-intelligence-brief.md'],
  ['docs/deliverables/EMERGING_TECH_POLICY_RADAR.md', 'public/downloads/emerging-tech-policy-radar.md'],
  ['docs/deliverables/BUSINESS_IMPLICATIONS_MATRIX.md', 'public/downloads/business-implications-matrix.md'],
  ['docs/deliverables/POLICY_POSITION_NOTE_SAMPLE.md', 'public/downloads/policy-position-note-sample.md'],
  ['docs/deliverables/MEETING_BRIEF_SAMPLE.md', 'public/downloads/meeting-brief-sample.md'],
  ['docs/deliverables/ADRS_SENSITIVITY_NOTE.md', 'public/downloads/adrs-sensitivity-note.md'],
  ['docs/deliverables/STAKEHOLDER_LANDSCAPE.json', 'public/downloads/stakeholder-landscape.json'],
  ['docs/deliverables/CONSULTATION_RESPONSE_SAMPLE.md', 'public/downloads/consultation-response-sample.md'],
  ['docs/deliverables/SPEAKING_BRIEF_SAMPLE.md', 'public/downloads/speaking-brief-sample.md'],
  ['docs/deliverables/INDUSTRY_INITIATIVES_TRACKER.md', 'public/downloads/industry-initiatives-tracker.md'],
  ['docs/deliverables/POLICY_CORPUS_DESCRIPTIVE_ANALYSIS.md', 'public/downloads/policy-corpus-descriptive-analysis.md'],
  ['docs/deliverables/TENCENT_PUBLIC_INFORMATION_IMPLICATIONS_BRIEF.md', 'public/downloads/tencent-public-information-implications-brief.md'],
  ['docs/deliverables/Global_AI_Policy_Executive_Briefing.pptx', 'public/downloads/Global_AI_Policy_Executive_Briefing.pptx'],
]);

const publicNameByCanonicalName = new Map(
  [...exports.entries()].map(([sourcePath, outputPath]) => [path.basename(sourcePath), path.basename(outputPath)]),
);

function publicArtifact(sourcePath: string, source: Buffer) {
  if (path.extname(sourcePath).toLowerCase() !== '.md') return source;
  let markdown = source.toString('utf8');
  for (const [canonicalName, publicName] of publicNameByCanonicalName) {
    markdown = markdown.replaceAll(`](${canonicalName}`, `](${publicName}`);
  }
  return Buffer.from(markdown);
}

const outputs = new Map<string, Buffer>();
for (const [sourcePath, outputPath] of exports) {
  outputs.set(outputPath, publicArtifact(sourcePath, fs.readFileSync(path.join(root, sourcePath))));
}
publishArtifacts('portfolio-exports', outputs);
