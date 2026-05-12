import { Page, expect } from '@playwright/test';

/**
 * ProjectPage — handles all board interactions.
 *
 * DOM structure confirmed from live inspection:
 *
 * SIDEBAR:
 *   <h2 class="font-medium">Web Application</h2>
 *   <h2 class="font-medium">Mobile Application</h2>
 *
 * BOARD COLUMNS (after clicking a project):
 *   <h2 class="font-semibold text-gray-700 mb-4 px-2">To Do (2)</h2>
 *   <h2 class="font-semibold text-gray-700 mb-4 px-2">In Progress (1)</h2>
 *   <h2 class="font-semibold text-gray-700 mb-4 px-2">Done (1)</h2>
 *
 *   NOTE: Column headers include a task count e.g. "To Do (2)".
 *         We use hasText which does partial matching, so "To Do" matches "To Do (2)".
 *
 * TASK CARDS:
 *   <h3 class="font-medium text-gray-900 mb-2">Implement user authentication</h3>
 *
 * TAGS (spans on each card):
 *   <span class="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">Feature</span>
 *   <span class="px-2 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800">High Priority</span>
 *   <span class="px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">Bug</span>
 *   <span class="px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">Design</span>
 */
export class ProjectPage {
  constructor(private page: Page) {}

  /**
   * Click a project by name in the left sidebar.
   * Projects are h2 elements with class "font-medium".
   */
  async navigateToProject(projectName: string): Promise<void> {
    await this.page.locator('h2.font-medium', { hasText: projectName }).click();
    // Wait for the board heading to confirm we landed on the right project
    await this.page.waitForSelector('h1.text-xl', { timeout: 10000 });
    console.log(`✓ Navigated to: ${projectName}`);
  }

  /**
   * Verify a task (h3) appears inside the correct column (h2).
   *
   * Column headers include a count suffix: "To Do (2)", "In Progress (1)".
   * hasText does partial matching, so "To Do" correctly matches "To Do (2)".
   *
   * We find the column container (a div wrapping the h2 header + task cards),
   * then look for the task h3 inside that container.
   */
  async verifyTaskInColumn(taskName: string, columnName: string): Promise<void> {
    // Find the div that contains the column header h2
    const column = this.page.locator('div').filter({
      has: this.page.locator('h2', { hasText: columnName }),
    }).last();

    await expect(column).toBeVisible({ timeout: 10000 });

    // Find the task h3 within that column
    const task = column.locator('h3', { hasText: taskName });
    await expect(task).toBeVisible({ timeout: 10000 });

    console.log(`✓ "${taskName}" found in "${columnName}"`);
  }

  /**
   * Verify a task card has all expected tag spans.
   *
   * We find the card div that contains the task h3, then
   * check each expected tag as a span within that same card.
   */
  async verifyTaskTags(taskName: string, expectedTags: string[]): Promise<void> {
    // Find the card: the most specific div containing the task h3
    const taskCard = this.page.locator('div').filter({
      has: this.page.locator('h3', { hasText: taskName }),
    }).last();

    for (const tag of expectedTags) {
      const tagSpan = taskCard.locator('span', { hasText: tag });
      await expect(tagSpan).toBeVisible({ timeout: 8000 });
      console.log(`  ✓ Tag "${tag}" verified`);
    }

    console.log(`✓ All tags verified for: "${taskName}"`);
  }
}
