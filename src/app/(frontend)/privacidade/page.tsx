import type { Metadata } from 'next'

import { LegalPage } from '@/components/legal/LegalPage'
import { privacy } from '@/content/legal'

import '../legal.css'

export const metadata: Metadata = {
  title: 'Política de privacidade',
  description: privacy.lead,
}

export default function PrivacyPage() {
  return <LegalPage doc={privacy} kind="privacy" />
}
