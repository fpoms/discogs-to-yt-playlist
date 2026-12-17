import { FormEvent, useState } from 'react';
import {
  Alert,
  Button,
  Checkbox,
  Divider,
  Grid,
  Group,
  List,
  ListItem,
  Textarea,
  TextInput,
  Title,
} from '@mantine/core';
import { useForm } from '@mantine/form';

type FormValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
  quadraInquiry: string;
};

type SubmitStatus = 'idle' | 'sending' | 'sent' | 'error';

export default function Contact() {
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const form = useForm<FormValues>({
    mode: 'uncontrolled',
    initialValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
      quadraInquiry: '',
    },

    validate: {
      email: (value) => (/^\S+@\S+$/.test(value) ? null : 'Invalid email'),
      name: (value) => (value.length > 0 ? null : 'No name provided'),
      subject: (value) => (value.length > 0 ? null : 'No subject line'),
      message: (value) => (value.length > 0 ? null : 'No message content'),
    },
  });

  const handleSubmit = async (values: FormValues, event: FormEvent | undefined) => {
    if (event) event.preventDefault();
    setStatus('sending');
    const formData = new FormData();

    for (const key in values) {
      formData.append(key, values[key as keyof FormValues]);
    }
    formData.append('access_key', 'f02bcad7-044b-4991-9d03-5fa239588cd5');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();

      if (data.success) {
        form.reset();
        setStatus('sent');
      } else {
        console.error('Error', data);
        setStatus('error');
      }
    } catch (error) {
      console.error('Error', error);
      setStatus('error');
    }
  };

  return (
    <Grid className="contact-page" grow>
      <Grid.Col span={{ base: 12, sm: 6 }}>
        <Title order={2}>Sales, Installs, and Custom Commisions </Title>
        <p>
          All loudspeakers are custom built on request. Please reach out to discuss a quote,
          including customizations specific to your deployment.
        </p>
        <p>Faited Systems also provides these services:</p>
        <List>
          <ListItem>Venue audio design and installation</ListItem>
          <ListItem>Advanced acoustic simulation</ListItem>
        </List>
        <Divider my="lg" />
      </Grid.Col>
      <Grid.Col span={{ base: 12, sm: 6 }}>
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <TextInput
            withAsterisk
            label="Name"
            placeholder="Your full name"
            key={form.key('name')}
            {...form.getInputProps('name')}
          />
          <TextInput
            withAsterisk
            label="Email"
            placeholder="your@email.com"
            key={form.key('email')}
            mt="sm"
            {...form.getInputProps('email')}
          />
          <TextInput
            withAsterisk
            label="Subject"
            placeholder="Quote for XX Quadras"
            key={form.key('subject')}
            mt="sm"
            {...form.getInputProps('subject')}
          />

          <Textarea
            withAsterisk
            label="Message"
            placeholder="Hello..."
            key={form.key('message')}
            mt="sm"
            {...form.getInputProps('message')}
          />
          <Checkbox
            label="Quadra Inquiry?"
            key={form.key('quadraInquiry')}
            mt="sm"
            {...form.getInputProps('quadraInquiry', { type: 'checkbox' })}
          />

          <Group justify="flex-end" mt="sm">
            <Button type="submit" loading={status === 'sending'}>
              Submit
            </Button>
          </Group>

          {status === 'sent' && (
            <Alert color="green" mt="sm" withCloseButton onClose={() => setStatus('idle')}>
              Email sent, you will receive a reply soon.
            </Alert>
          )}
          {status === 'error' && (
            <Alert color="red" mt="sm" withCloseButton onClose={() => setStatus('idle')}>
              Something went wrong sending your message. Please try again.
            </Alert>
          )}

          <Checkbox name="botcheck" hidden={true} style={{ display: 'none' }} />
        </form>
      </Grid.Col>
    </Grid>
  );
}
