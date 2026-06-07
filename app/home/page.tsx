import AuthGuard from '@/components/AuthGuard';
import HomeDashboard from '@/components/home/HomeDashboard';

export default function HomePage() {
  return (
    <AuthGuard>
      <HomeDashboard />
    </AuthGuard>
  );
}
