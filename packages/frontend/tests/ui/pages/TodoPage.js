const { expect } = require('@playwright/test');

class TodoPage {
  constructor(page) {
    this.page = page;
    this.todoInput = page.getByPlaceholder('What needs to be done?');
    this.addButton = page.getByRole('button', { name: /add/i });
  }

  async goto() {
    await this.page.goto('http://localhost:3000');
    await expect(this.page.getByRole('heading', { name: /todo app/i })).toBeVisible();
  }

  async addTodo(title) {
    await this.todoInput.fill(title);
    await this.addButton.click();
    await this.todoInput.waitFor({ state: 'visible' });
  }

 getTodoItem(title) {
    return this.page.getByRole('listitem').filter({ hasText: title });
  }

  async toggleTodo(title) {
    const todoItem = this.getTodoItem(title);
    const checkbox = todoItem.getByRole('checkbox');
    await checkbox.click();
  }

  async deleteTodo(title) {
    const todoItem = this.getTodoItem(title);
    const deleteButton = todoItem.getByRole('button', { name: /delete/i });
    await deleteButton.click();
  }

  async editTodo(oldTitle, newTitle) {
    const todoItem = this.getTodoItem(oldTitle);
    const editButton = todoItem.getByRole('button', { name: /edit/i });
    await editButton.click();
    
    // Wait for the edit mode to appear and find the input by its value
    await this.page.waitForTimeout(300); // Brief wait for UI update
    const editInput = this.page.locator(`input[value="${oldTitle}"]`);
    await editInput.waitFor({ state: 'visible', timeout: 5000 });
    await editInput.clear();
    await editInput.fill(newTitle);
    
    // Click save button
    const saveButton = this.page.getByRole('button', { name: /save/i });
    await saveButton.click();
  }

  async isTodoCompleted(title) {
    const todoItem = this.getTodoItem(title);
    const checkbox = todoItem.getByRole('checkbox');
    return await checkbox.isChecked();
  }

  async getTodoCount() {
    const items = await this.page.getByRole('listitem').all();
    return items.length;
  }

  async waitForTodoToAppear(title) {
    await expect(this.getTodoItem(title)).toBeVisible();
  }

  async waitForTodoToDisappear(title) {
    await expect(this.getTodoItem(title)).not.toBeVisible();
  }

  async getStatsText(type) {
    // type is either 'items left' or 'completed'
    return this.page.getByText(new RegExp(`\\d+ ${type}`, 'i'));
  }

  async getEmptyStateMessage() {
    return this.page.getByText(/no todos yet/i);
  }
}

module.exports = { TodoPage };
