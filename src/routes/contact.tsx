import react from 'react';
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/contact')({ component: Contact })

function Contact() {
  return (
    <section>
      <p>hello human</p>
    </section>
  );
}

