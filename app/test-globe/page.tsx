import { TravelGlobe } from '@/components/travel-globe';

export default function TestGlobePage() {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto py-8">
        <h1 className="text-3xl font-bold text-center mb-8">Test Globe Component</h1>
        <TravelGlobe />
      </div>
    </div>
  );
}
