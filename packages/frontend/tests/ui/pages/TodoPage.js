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

  async getTodoItem(title) {
    return this.page.getByRole('listitem').filter({ hasText: title });
  }

  async toggleTodo(title) {
    const todoItem = await this.getTodoItem(title);
    const checkbox = todoItem.getByRole('checkbox');
    await checkbox.click();
  }

  async deleteTodo(title) {
    const todoItem = await this.getTodoItem(title);
    const deleteButton = todoItem.getByRole('button', { name: /delete/i });
    await deleteButton.click();
  }

  async isTodoCompleted(title) {
    const todoItem = await this.getTodoItem(title);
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
    await expect(this.getTodoItem(title)).not.toBeVisible({ timeout: 5000 });
  }
}

module.exports = { TodoPage };
