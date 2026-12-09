import type { ContactLink } from './types'

export const contact = {
  title: 'Get in Touch',
  // The last sentence uses non-breaking spaces (\u00a0), so "I'm always happy to connect." stays on one line.
  intro: "Feel free to reach out through any of the links below or send me a message. I'm\u00a0always\u00a0happy\u00a0to\u00a0connect.",
  status: {
    label: 'Status',
    text: 'Looking for late 2026 or anytime 2027 internship opportunities (open to any term).',
    updated: 'Last updated: December 2026',
  },
  connectTitle: 'Connect Directly',
  documentsTitle: 'Documents',
  links: [
    { kind: 'email', label: 'Email', value: 'hakeemkashif34@gmail.com', href: 'mailto:hakeemkashif34@gmail.com' },
    { kind: 'linkedin', label: 'LinkedIn', value: 'linkedin.com/in/hakeem-kashif', href: 'https://www.linkedin.com/in/hakeem-kashif' },
    { kind: 'github', label: 'GitHub', value: 'github.com/hakeemkashif-34', href: 'https://github.com/hakeemkashif-34' },
  ] satisfies ContactLink[],

  form: {
    title: 'Send a Message',
    /**
     * Web3Forms access key (from web3forms.com). It is safe to keep in the site code.
     * Empty means messages aren't connected yet: the form still checks fields but doesn't send.
     */
    accessKey: '1eefd521-4e51-429b-abf5-dd59e21eb714',
    endpoint: 'https://api.web3forms.com/submit',
    subject: 'New message from hakeemportfolio.com',
    labels: { name: 'Your Name', email: 'Your Email', message: 'Message' },
    placeholders: { name: 'Your name', email: 'you@example.com', message: 'Write your message here...' },
    errors: {
      nameRequired: 'Please enter your name.',
      emailRequired: 'Please enter your email.',
      emailInvalid: 'Please enter a valid email address.',
      messageRequired: 'Please enter a message.',
      messageShort: 'Please write at least 10 characters.',
    },
    minMessageLength: 10,
    send: 'Send Message',
    sending: 'Sending...',
    success: "Thanks! Your message was sent. I'll get back to you soon.",
    failure: 'Something went wrong and your message was not sent. Please try again, or email me directly.',
    notConnected: "Messages aren't connected yet. Please email me directly for now.",
  },
}
