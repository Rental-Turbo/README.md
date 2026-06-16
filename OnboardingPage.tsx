import { useState } from 'react';
import FormWizard from '@/components/FormWizard';
import SuccessPage from '@/components/SuccessPage';

export default function OnboardingPage() {
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-muted/50">
      {submittedId ? (
        <SuccessPage id={submittedId} />
      ) : (
        <FormWizard onSuccess={setSubmittedId} />
      )}
    </div>
  );
}
