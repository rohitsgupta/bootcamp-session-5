const { test, expect } = require('@playwright/test');
const { TodoPage } = require('./pages/TodoPage');

test.describe('TODO App - Critical User Journeys', () => {
  let todoPage;

  test.beforeEach(async ({ page }) => {
    todoPage = new TodoPage(page);
    await todoPage.goto();
  });

  test('creates a new todo item', async ({ page }) => {
    const todoTitle = 'Buy groceries';
    
    await todoPage.addTodo(todoTitle);
    
    await expect(todoPage.getTodoItem(todoTitle)).toBeVisible();
    await expect(page.getByRole('listitem')).toHaveCount(1);
  });

  test('toggles todo completion status', async ({ page }) => {
    const todoTitle = 'Complete project';
    
    await todoPage.addTodo(todoTitle);
    await todoPage.waitForTodoToAppear(todoTitle);
    
    const initialCompleted = await todoPage.isTodoCompleted(todoTitle);
    expect(initialCompleted).toBe(false);
    
    await todoPage.toggleTodo(todoTitle);
    await page.waitForTimeout(500);
    
    const afterToggle = await todoPage.isTodoCompleted(todoTitle);
    expect(afterToggle).toBe(true);
  });

  test('deletes a todo item', async ({ page }) => {
    const todoTitle = 'Task to delete';
    
    await todoPage.addTodo(todoTitle);
    await todoPage.waitForTodoToAppear(todoTitle);
    
    const countBefore = await todoPage.getTodoCount();
    expect(countBefore).toBe(1);
    
    await todoPage.deleteTodo(todoTitle);
    await todoPage.waitForTodoToDisappear(todoTitle);
    
    const countAfter = await todoPage.getTodoCount();
    expect(countAfter).toBe(0);
  });

  test('handles API error gracefully', async ({ page }) => {
    await page.route('**/api/todos', route => {
      route.abort('failed');
    });
    
    await page.reload();
    
    const errorIndicator = page.getByText(/error|failed|unable/i);
    await expect(errorIndicator.or(page.getByRole('progressbar'))).toBeVisible({ timeout: 3000 });
  });

  test('displays empty state when no todos exist', async ({ page }) => {
    await expect(page.getByRole('listitem')).toHaveCount(0, { timeout: 5000 });
    
    await expect(todoPage.todoInput).toBeVisible();
    await expect(todoPage.addButton).toBeVisible();
  });
});
