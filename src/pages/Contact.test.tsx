import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { renderWithMantine } from '../test/render';
import Contact from './Contact';

const SUCCESS_MESSAGE = 'Email sent, you will receive a reply soon.';
const SEND_ERROR_MESSAGE = 'Something went wrong sending your message. Please try again.';

function mockFetch(body: unknown) {
  const fetchMock = vi.fn().mockResolvedValue({ json: () => Promise.resolve(body) });
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

async function fillInForm() {
  const user = userEvent.setup();
  await user.type(screen.getByLabelText(/name/i), 'Ada Lovelace');
  await user.type(screen.getByLabelText(/email/i), 'ada@example.com');
  await user.type(screen.getByLabelText(/subject/i), 'Quote for 4 Quadras');
  await user.type(screen.getByLabelText(/message/i), 'Hello there');
  return user;
}

describe('Contact form', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('shows the email sent message after a successful submit', async () => {
    const fetchMock = mockFetch({ success: true });
    renderWithMantine(<Contact />);

    const user = await fillInForm();
    await user.click(screen.getByRole('button', { name: /submit/i }));

    expect(await screen.findByText(SUCCESS_MESSAGE)).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledWith(
      'https://api.web3forms.com/submit',
      expect.objectContaining({ method: 'POST' })
    );
    // The form is cleared once the message has been sent.
    expect(screen.getByLabelText(/name/i)).toHaveValue('');
  });

  it('shows validation errors and does not send when fields are invalid', async () => {
    const fetchMock = mockFetch({ success: true });
    renderWithMantine(<Contact />);

    const user = userEvent.setup();
    await user.type(screen.getByLabelText(/email/i), 'not-an-email');
    await user.click(screen.getByRole('button', { name: /submit/i }));

    expect(await screen.findByText('Invalid email')).toBeInTheDocument();
    expect(screen.getByText('No name provided')).toBeInTheDocument();
    expect(screen.getByText('No subject line')).toBeInTheDocument();
    expect(screen.getByText('No message content')).toBeInTheDocument();
    expect(fetchMock).not.toHaveBeenCalled();
    expect(screen.queryByText(SUCCESS_MESSAGE)).not.toBeInTheDocument();
  });

  it('shows an error message when the email fails to send', async () => {
    mockFetch({ success: false, message: 'Invalid access key' });
    vi.spyOn(console, 'error').mockImplementation(() => {});
    renderWithMantine(<Contact />);

    const user = await fillInForm();
    await user.click(screen.getByRole('button', { name: /submit/i }));

    expect(await screen.findByText(SEND_ERROR_MESSAGE)).toBeInTheDocument();
    await waitFor(() => expect(screen.queryByText(SUCCESS_MESSAGE)).not.toBeInTheDocument());
  });
});
