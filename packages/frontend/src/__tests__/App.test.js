import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import App from '../App';

// Create a test query client
const createTestQueryClient = () =>
  new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

// Mock fetch for tests
global.fetch = jest.fn(() =>
  Promise.resolve({
    ok: true,
    json: () => Promise.resolve([]),
  })
);

const renderApp = () => {
  const testQueryClient = createTestQueryClient();
  return render(
    <QueryClientProvider client={testQueryClient}>
      <App />
    </QueryClientProvider>
  );
};

test('renders TODO App heading', async () => {
  renderApp();
  const headingElement = await screen.findByText(/TODO App/i);
  expect(headingElement).toBeInTheDocument();
});

test('displays empty state message when no todos exist', async () => {
  global.fetch.mockResolvedValueOnce({
    ok: true,
    json: async () => [],
  });

  renderApp();

  await waitFor(() => {
    expect(screen.getByText(/no todos yet/i)).toBeInTheDocument();
  });
});

test('calculates and displays correct stats for incomplete items', async () => {
  const mockTodos = [
    { id: 1, title: 'Test 1', completed: false },
    { id: 2, title: 'Test 2', completed: false },
    { id: 3, title: 'Test 3', completed: true },
  ];

  global.fetch.mockResolvedValueOnce({
    ok: true,
    json: async () => mockTodos,
  });

  renderApp();

  await waitFor(() => {
    expect(screen.getByText('2 items left')).toBeInTheDocument();
  });
  
  expect(screen.getByText('1 completed')).toBeInTheDocument();
});

test('deletes a todo when delete button is clicked', async () => {
  const mockTodos = [
    { id: 1, title: 'Test Todo', completed: false },
  ];

  global.fetch
    .mockResolvedValueOnce({
      ok: true,
      json: async () => mockTodos,
    })
    .mockResolvedValueOnce({
      ok: true,
      json: async () => ({ success: true }),
    })
    .mockResolvedValueOnce({
      ok: true,
      json: async () => [],
    });

  renderApp();

  await waitFor(() => {
    expect(screen.getByText('Test Todo')).toBeInTheDocument();
  });

  const deleteButton = screen.getByRole('button', { name: /delete/i });
  await userEvent.click(deleteButton);

  await waitFor(() => {
    expect(global.fetch).toHaveBeenCalledWith(
      expect.stringContaining('/api/todos/1'),
      expect.objectContaining({ method: 'DELETE' })
    );
  });
});

test('edits a todo when edit button is clicked and saved', async () => {
  const mockTodos = [
    { id: 1, title: 'Original Title', completed: false },
  ];

  global.fetch
    .mockResolvedValueOnce({
      ok: true,
      json: async () => mockTodos,
    })
    .mockResolvedValueOnce({
      ok: true,
      json: async () => ({ ...mockTodos[0], title: 'Updated Title' }),
    })
    .mockResolvedValueOnce({
      ok: true,
      json: async () => [{ id: 1, title: 'Updated Title', completed: false }],
    });

  renderApp();

  await waitFor(() => {
    expect(screen.getByText('Original Title')).toBeInTheDocument();
  });

  const editButton = screen.getByRole('button', { name: /edit/i });
  await userEvent.click(editButton);

  const input = screen.getByDisplayValue('Original Title');
  await userEvent.clear(input);
  await userEvent.type(input, 'Updated Title');

  const saveButton = screen.getByRole('button', { name: /save/i });
  await userEvent.click(saveButton);

  await waitFor(() => {
    expect(global.fetch).toHaveBeenCalledWith(
      expect.stringContaining('/api/todos/1'),
      expect.objectContaining({
        method: 'PUT',
        body: JSON.stringify({ title: 'Updated Title' }),
      })
    );
  });
});

test('handles API error gracefully', async () => {
  global.fetch.mockRejectedValueOnce(new Error('Network error'));

  renderApp();

  await waitFor(() => {
    expect(screen.getByText(/failed to load todos/i)).toBeInTheDocument();
  });
});

test('uses relative API URL', async () => {
  // This test verifies that fetch is called with a relative URL path
  global.fetch.mockResolvedValueOnce({
    ok: true,
    json: async () => [],
  });

  renderApp();

  await waitFor(() => {
    expect(global.fetch).toHaveBeenCalledWith('/api/todos');
  });
});

afterEach(() => {
  jest.clearAllMocks();
});
