import { getBuiltInScenarios } from '../src/data/scenarios';
import { validateStoryGraph } from '../src/engine/validateStoryGraph';

const scenarios = getBuiltInScenarios('2026-12-13');
let totalNodes = 0;
let totalInterludes = 0;
let totalQuests = 0;
let totalEndings = 0;
let hasFailures = false;

console.log('\n🔍 ItsLife — Story Graph & Side Mission Integrity Verification\n');

for (const scenario of scenarios) {
  const report = validateStoryGraph(scenario);
  totalNodes += report.nodeCount;
  totalInterludes += report.interludeCount;
  totalQuests += report.questCount;
  totalEndings += report.endingCount;

  const badge = report.valid ? '✅ PASS' : '❌ FAIL';
  console.log(
    `${badge}  [${scenario.id}] nodes=${report.nodeCount}${
      report.interludeCount ? ` + ${report.interludeCount} encounters` : ''
    }${report.questCount ? ` + ${report.questCount} quests` : ''}, reachable=${
      report.reachableNodeCount
    }/${report.nodeCount}, endings=${report.reachableEndingIds.length}/${
      report.endingCount
    }`
  );

  for (const issue of report.issues) {
    const icon = issue.severity === 'error' ? '   ✖' : '   ⚠';
    console.log(`${icon} [${issue.code}] ${issue.message}`);
  }

  if (!report.valid) {
    hasFailures = true;
  }
}

console.log(
  `\n📊 Total authored playable content: ${totalNodes} main/branch nodes, ${totalInterludes} random encounters, ${totalQuests} multi-step side missions, ${totalEndings} endings across ${scenarios.length} built-in scenarios.\n`
);

if (hasFailures) {
  console.error('❌ Story graph validation failed. Fix all errors before building.');
  process.exit(1);
}

console.log('✨ All story graphs, encounters, NPCs, and side missions verified with zero broken links.\n');
