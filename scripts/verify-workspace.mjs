#!/usr/bin/env node

/**
 * Daisy Organic Workspace Verification Script
 * Fails with nonzero exit status if invoked from wrong repository
 */

import { execSync } from 'child_process';
import { realpathSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const EXPECTED_ROOT = '/Users/rupamdolui/daisy-organic'.replace(/\/+$/, '');
const EXPECTED_BRANCH = 'main';

function runGitCommand(command) {
  try {
    return execSync(`git ${command}`, { encoding: 'utf-8', stdio: ['pipe', 'pipe', 'pipe'] }).trim();
  } catch (error) {
    return null;
  }
}

function getCanonicalPath(path) {
  try {
    return realpathSync(path);
  } catch {
    return path;
  }
}

let hasErrors = false;

const cwd = process.cwd();
const canonicalCwd = getCanonicalPath(cwd);
const isInsideExpected = canonicalCwd === EXPECTED_ROOT ||
  canonicalCwd.startsWith(EXPECTED_ROOT + '/') ||
  cwd === EXPECTED_ROOT ||
  cwd.startsWith(EXPECTED_ROOT + '/');

if (!isInsideExpected) {
  console.error(`❌ FAILED: Current directory ${cwd} is not the Daisy Organic workspace (${EXPECTED_ROOT})`);
  process.exit(1);
}

const gitRoot = runGitCommand('rev-parse --show-toplevel');
if (!gitRoot || getCanonicalPath(gitRoot) !== EXPECTED_ROOT) {
  console.error(`❌ FAILED: Git root is ${gitRoot || 'unknown'}, expected ${EXPECTED_ROOT}`);
  hasErrors = true;
}

const currentBranch = runGitCommand('branch --show-current');
if (currentBranch !== EXPECTED_BRANCH) {
  console.error(`❌ FAILED: Current branch is ${currentBranch || 'unknown'}, expected ${EXPECTED_BRANCH}`);
  hasErrors = true;
}

const headHash = runGitCommand('rev-parse HEAD');
if (!headHash) {
  console.error(`❌ FAILED: Cannot determine HEAD commit hash`);
  hasErrors = true;
} else {
  const d01Hash = '8a7cd5fd19677364968456b0a3f06bc97b59feb7';
  const d02Hash = '4168c87b5b6ecca42e4a5f3c5647acf347285ec3';

  const isAncestor = (hash, ancestor) => {
    try {
      execSync(`git merge-base --is-ancestor ${ancestor} ${hash}`, { stdio: ['pipe', 'pipe', 'pipe'] });
      return true;
    } catch {
      return false;
    }
  };

  const currentCommitIsOk = headHash === d01Hash || headHash === d02Hash || isAncestor(headHash, d01Hash) || isAncestor(headHash, d02Hash);

  if (!currentCommitIsOk) {
    console.error(`❌ WARNING: HEAD hash ${headHash} is not one of the checkpoint commits`);
    console.error(`   Expected D01: ${d01Hash}`);
    console.error(`   Expected D02: ${d02Hash}`);
    hasErrors = true;
  }
}

const repoId = runGitCommand('config --get remote.origin.url');
const forbiddenRepos = [
  '/Users/rupamdolui/bizflow',
  '/Users/rupamdolui/portfolio',
  '/Users/rupamdolui/Project-Recovery'
];

if (repoId) {
  for (const forbidden of forbiddenRepos) {
    if (repoId.includes(forbidden) || repoId.includes('bizflow')) {
      console.error(`❌ FAILED: Repository appears to be a forbidden workspace`);
      console.error(`   Remote URL contains: ${forbidden}`);
      hasErrors = true;
    }
  }
}

if (hasErrors) {
  console.error(`\n❌ Workspace verification FAILED\n`);
  process.exit(1);
}

console.log(`✅ Workspace verification PASSED`);
console.log(`   Working directory: ${cwd}`);
console.log(`   Git root: ${gitRoot}`);
console.log(`   Branch: ${currentBranch}`);
console.log(`   HEAD: ${headHash}`);
process.exit(0);