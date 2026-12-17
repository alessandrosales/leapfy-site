import type { Metadata } from 'next'

import { LegalPage } from '@/components/legal/LegalPage'
import { terms } from '@/content/legal'

import '../legal.css'

export const metadata: Metadata = {
  title: 'Termos de uso',
  description: terms.lead,
}

export default function TermsPage() {
  return <LegalPage doc={terms} kind="terms" />
}
