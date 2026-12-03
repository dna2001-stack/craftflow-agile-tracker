import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App.jsx';

describe('CraftFlow Agile Tracker App', () => {
  beforeEach(() => {
    global.fetch = vi.fn();
  });

  it('loads and displays initial stories and bugs', async () => {
    global.fetch
      .mockResolvedValueOnce({
        ok: true,
        status: 200,
        json: async () => [{ id: 1, title: 'Setup CI', description: 'GitHub Actions', storyPoints: 3, status: 'TODO' }],
      })
      .mockResolvedValueOnce({
        ok: true,
        status: 200,
        json: async () => [{ id: 10, title: 'Fix typo', description: 'Header', severity: 'LOW', status: 'DONE' }],
      });

    render(<App />);

    expect(await screen.findByText('Setup CI')).toBeInTheDocument();
    expect(screen.getByText('Fix typo')).toBeInTheDocument();
    expect(screen.getByText('Done: 1')).toBeInTheDocument();
  });

  it('creates a new story and updates its status', async () => {
    global.fetch
      .mockResolvedValueOnce({ ok: true, status: 200, json: async () => [] })
      .mockResolvedValueOnce({ ok: true, status: 200, json: async () => [] })
      .mockResolvedValueOnce({
        ok: true,
        status: 201,
        json: async () => ({
          id: 2,
          title: 'Build Docker image',
          description: 'Multi-stage',
          storyPoints: 5,
          status: 'TODO',
        }),
      })
      .mockResolvedValueOnce({
        ok: true,
        status: 200,
        json: async () => ({
          id: 2,
          title: 'Build Docker image',
          description: 'Multi-stage',
          storyPoints: 5,
          status: 'IN_PROGRESS',
        }),
      });

    render(<App />);
    await waitFor(() => expect(screen.getByText('No stories yet.')).toBeInTheDocument());

    fireEvent.change(screen.getByLabelText('Story Title'), {
      target: { value: 'Build Docker image' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Add Story' }));

    expect(await screen.findByText('Build Docker image')).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('Status for Build Docker image'), {
      target: { value: 'IN_PROGRESS' },
    });

    await waitFor(() =>
      expect(screen.getByLabelText('Status for Build Docker image').value).toBe('IN_PROGRESS')
    );
  });

  it('reports a new bug via the bug form', async () => {
    global.fetch
      .mockResolvedValueOnce({ ok: true, status: 200, json: async () => [] })
      .mockResolvedValueOnce({ ok: true, status: 200, json: async () => [] })
      .mockResolvedValueOnce({
        ok: true,
        status: 201,
        json: async () => ({
          id: 5,
          title: 'Crash on empty payload',
          description: 'Returns 500',
          severity: 'CRITICAL',
          status: 'TODO',
        }),
      });

    render(<App />);
    await waitFor(() => expect(screen.getByText('No bugs reported.')).toBeInTheDocument());

    fireEvent.change(screen.getByLabelText('Bug Title'), {
      target: { value: 'Crash on empty payload' },
    });
    fireEvent.change(screen.getByLabelText('Severity'), {
      target: { value: 'CRITICAL' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Report Bug' }));

    expect(await screen.findByText('Crash on empty payload')).toBeInTheDocument();
    expect(screen.getByText('CRITICAL', { selector: 'span.badge' })).toBeInTheDocument();
  });
});
