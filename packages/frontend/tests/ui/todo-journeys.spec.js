const { test, expect } = require('@playwright/test');
const { TodoPage } = require('./pages/TodoPage');

test.describe('TODO App - Critical User Journeys', () => {
  let todoPage;

  test.beforeEach(async ({ page }) => {
    todoPage = new TodoPage(page);
    await todoPage.goto();
    
    // Clean up any existing todos to start fresh
    let deleteButtons = page.getByRole('button', { name: /delete/i });
    let count = await deleteButtons.count();
    
    while (count > 0) {
      await deleteButtons.first().click();
      await page.waitForTimeout(200);
      count = await deleteButtons.count();
      if (count > 10) break; // Safety break
    }
  });

  test.afterEach(async ({ page }) => {
    // Clean up all todos after each test for isolation
    // Keep deleting until no more delete buttons exist
    let deleteButtons = page.getByRole('button', { name: /delete/i });
    let count = await deleteButtons.count();
    
    while (count > 0) {
      // Always click the first delete button
      await deleteButtons.first().click();
      // Wait a bit for the deletion to complete
      await page.waitForTimeout(200);
      // Recount
      count = await deleteButtons.count();
      
      // Safety: break after 10 iterations to avoid infinite loop
      if (count > 10) break;
    }
  });

  test('toggles todo completion status', async ({ page }) => {
    const todoTitle = 'Complete project';
    
    await todoPage.addTodo(todoTitle);
    await todoPage.waitForTodoToAppear(todoTitle);
    
    const initialCompleted = await todoPage.isTodoCompleted(todoTitle);
    expect(initialCompleted).toBe(false);
    
    await todoPage.toggleTodo(todoTitle);
    
    // Wait for the checkbox to be checked (state-based wait)
    const todoItem = await todoPage.getTodoItem(todoTitle);
    const checkbox = todoItem.getByRole('checkbox');
    await expect(checkbox).toBeChecked();
    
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
    
    // Check for the actual error message from our implementation
    const errorMessage = page.getByText(/failed to load todos/i);
    await expect(errorMessage).toBeVisible({ timeout: 3000 });
  });
});
