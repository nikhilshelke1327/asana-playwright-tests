/**
 * asana.spec.ts — Data-driven test suite for the Project Board demo app.
 *
 * All 6 test scenarios are driven from data/testData.json.
 * One forEach loop generates all 6 tests — zero code duplication.
 * To add a 7th test: just add a new entry to testData.json.
 */
import { test } from '@playwright/test';
import { ProjectPage } from '../pages/ProjectPage';
import testData from '../data/testData.json';

interface TestScenario {
  testName: string;
  project: string;
  taskName: string;
  column: string;
  tags: string[];
}

(testData as TestScenario[]).forEach((scenario: TestScenario) => {

  test(scenario.testName, async ({ page }) => {
    // storageState in playwright.config.ts means we start already logged in
    await page.goto('https://animated-gingersnap-8cf7f2.netlify.app/');
    await page.waitForSelector('h2.font-medium', { timeout: 15000 });

    const projectPage = new ProjectPage(page);

    // Step 1: Navigate to the correct project via the sidebar
    await projectPage.navigateToProject(scenario.project);

    // Step 2: Verify the task is in the correct column
    await projectPage.verifyTaskInColumn(scenario.taskName, scenario.column);

    // Step 3: Verify the task has all expected tags
    await projectPage.verifyTaskTags(scenario.taskName, scenario.tags);
  });

});
