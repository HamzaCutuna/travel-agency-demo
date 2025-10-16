'use client';

import { useAuth } from '@/lib/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  MapPin, 
  CreditCard, 
  Calendar, 
  Plus, 
  Settings, 
  BarChart3,
  FileText,
  Eye
} from 'lucide-react';

// Mock data - will be replaced with database queries
const mockStats = {
  totalBookings: 156,
  totalRevenue: '45,230.00',
  pendingBookings: 12,
  activeOffers: 28,
};

const mockRecentBookings = [
  {
    id: '1',
    customerName: 'Ahmed Hasanović',
    offerTitle: 'Istanbul Dan Državnosti',
    totalPrice: '658.00',
    status: 'pending',
    createdAt: '2025-01-15',
  },
  {
    id: '2',
    customerName: 'Marija Petrović',
    offerTitle: 'Beč Dan Državnosti',
    totalPrice: '415.00',
    status: 'confirmed',
    createdAt: '2025-01-14',
  },
  {
    id: '3',
    customerName: 'Hasan Kadić',
    offerTitle: 'Jednodnevni izlet Zagreb',
    totalPrice: '55.00',
    status: 'paid',
    createdAt: '2025-01-13',
  },
];

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-800',
  confirmed: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
  paid: 'bg-blue-100 text-blue-800',
};

const statusLabels = {
  pending: 'Na čekanju',
  confirmed: 'Potvrđeno',
  cancelled: 'Otkazano',
  paid: 'Plaćeno',
};

export default function AdminDashboard() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && (!user || user.user_metadata?.role !== 'admin')) {
      router.push('/prijava');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="animate-pulse">
          <div className="h-16 bg-white border-b"></div>
          <div className="container py-8">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-8"></div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="h-32 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!user || user.user_metadata?.role !== 'admin') {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Admin Header */}
      <header className="bg-white border-b">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center space-x-4">
            <h1 className="text-xl font-bold">Admin Panel</h1>
            <Badge variant="secondary">Elle Travel</Badge>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-muted-foreground">
              Dobrodošli, {user.user_metadata?.name || user.email}
            </span>
            <Button variant="outline" size="sm" asChild>
              <Link href="/">Nazad na sajt</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="container py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Ukupno rezervacija</p>
                  <p className="text-2xl font-bold">{mockStats.totalBookings}</p>
                </div>
                <Calendar className="h-8 w-8 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Ukupan prihod</p>
                  <p className="text-2xl font-bold">{mockStats.totalRevenue} BAM</p>
                </div>
                <CreditCard className="h-8 w-8 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Na čekanju</p>
                  <p className="text-2xl font-bold">{mockStats.pendingBookings}</p>
                </div>
                <Users className="h-8 w-8 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Aktivne ponude</p>
                  <p className="text-2xl font-bold">{mockStats.activeOffers}</p>
                </div>
                <MapPin className="h-8 w-8 text-muted-foreground" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Quick Actions */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Brze akcije</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full justify-start" asChild>
                  <Link href="/admin/ponude/nova">
                    <Plus className="w-4 h-4 mr-2" />
                    Nova ponuda
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start" asChild>
                  <Link href="/admin/ponude">
                    <Eye className="w-4 h-4 mr-2" />
                    Sve ponude
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start" asChild>
                  <Link href="/admin/rezervacije">
                    <Calendar className="w-4 h-4 mr-2" />
                    Rezervacije
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start" asChild>
                  <Link href="/admin/kategorije">
                    <Settings className="w-4 h-4 mr-2" />
                    Kategorije
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start" asChild>
                  <Link href="/admin/korisnici">
                    <Users className="w-4 h-4 mr-2" />
                    Korisnici
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Recent Bookings */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Najnovije rezervacije</CardTitle>
                <Button variant="outline" size="sm" asChild>
                  <Link href="/admin/rezervacije">Pogledaj sve</Link>
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockRecentBookings.map((booking) => (
                    <div key={booking.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <h3 className="font-semibold">{booking.customerName}</h3>
                        <p className="text-sm text-muted-foreground">{booking.offerTitle}</p>
                        <p className="text-sm text-muted-foreground">{booking.createdAt}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">{booking.totalPrice} BAM</p>
                        <Badge className={statusColors[booking.status as keyof typeof statusColors]}>
                          {statusLabels[booking.status as keyof typeof statusLabels]}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
