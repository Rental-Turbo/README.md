import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { getProperty, GetPropertyOutputType } from 'zite-endpoints-sdk';
import { Skeleton } from '@/components/ui/skeleton';
import Logo from '@/components/Logo';
import PropertyCard from '@/components/apply/PropertyCard';
import ApplicationForm from '@/components/apply/ApplicationForm';
import ApplicationSuccess from '@/components/apply/ApplicationSuccess';

type Property = GetPropertyOutputType;

export default function ApplyPage() {
  const { propertyId } = useParams<{ propertyId: string }>();
  const [property, setProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [result, setResult] = useState<{ applicationId: string; charges: { id: string; description: string; amount: number; paymentType: string }[] } | null>(null);

  useEffect(() => {
    if (!propertyId) return;
    getProperty({ propertyId }).then(setProperty).catch(() => setError('Property not found or unavailable.')).finally(() => setLoading(false));
  }, [propertyId]);

  if (loading) return <LoadingSkeleton />;
  if (error || !property) return <ErrorState message={error || 'Property not found.'} />;
  if (result) return <ApplicationSuccess property={property} charges={result.charges} applicationId={result.applicationId} />;

  return (
    <div className="min-h-screen bg-muted/40">
      <header className="bg-background border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 h-14 flex items-center gap-2">
          <Logo size="sm" />
          <span className="font-bold text-sm">VIVIA Property</span>
          <span className="text-muted-foreground text-xs ml-auto">Rental Application</span>
        </div>
      </header>
      <div className="container mx-auto px-4 py-8 max-w-3xl space-y-6">
        <PropertyCard property={property} />
        <ApplicationForm property={property} onSuccess={setResult} />
      </div>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="min-h-screen bg-muted/40">
      <div className="container mx-auto px-4 py-8 max-w-3xl space-y-6">
        <Skeleton className="h-48 rounded-xl" />
        <Skeleton className="h-96 rounded-xl" />
      </div>
    </div>
  );
}

function ErrorState({ message }: { message: string }) {
  return (
    <div className="min-h-screen bg-muted/40 flex items-center justify-center">
      <div className="text-center space-y-3">
        <Logo size="lg" />
        <h2 className="text-xl font-semibold">Property Unavailable</h2>
        <p className="text-muted-foreground text-sm">{message}</p>
      </div>
    </div>
  );
}
