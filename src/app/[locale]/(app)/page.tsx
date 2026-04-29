import { CalendarCheck, Package, Users, Wallet } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  getDashboardStats,
  getRecentBookings,
  getUpcomingReturns,
} from "@/db/queries/dashboard";

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date instanceof Date ? date : new Date(date));
}

export default async function DashboardPage() {
  const t = await getTranslations("dashboard");
  const tb = await getTranslations("bookings");
  const tc = await getTranslations("common");

  const stats = await getDashboardStats();
  const recentBookings = await getRecentBookings(5);
  const upcomingReturns = await getUpcomingReturns(5);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {t("totalEquipment")}
            </CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalEquipment}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {t("totalCustomers")}
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalCustomers}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {t("activeBookings")}
            </CardTitle>
            <CalendarCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.activeBookings}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {t("revenueThisMonth")}
            </CardTitle>
            <Wallet className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(stats.revenueThisMonth)}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>{t("recentBookings")}</CardTitle>
          </CardHeader>
          <CardContent>
            {recentBookings.length === 0 ? (
              <p className="text-sm text-muted-foreground">{tc("noResults")}</p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{tb("customer")}</TableHead>
                    <TableHead>{tb("equipment")}</TableHead>
                    <TableHead>{tb("status")}</TableHead>
                    <TableHead>{tb("totalAmount")}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentBookings.map((booking) => (
                    <TableRow key={booking.id}>
                      <TableCell className="font-medium">
                        {booking.customerName}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {booking.equipmentNames.slice(0, 2).join(", ")}
                        {booking.equipmentNames.length > 2 &&
                          ` +${booking.equipmentNames.length - 2}`}
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">
                          {tb(
                            `status${booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}` as
                              | "statusDraft"
                              | "statusQuoted"
                              | "statusConfirmed"
                              | "statusCancelled"
                              | "statusCompleted",
                          )}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {formatCurrency(booking.totalPrice)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t("upcomingReturns")}</CardTitle>
          </CardHeader>
          <CardContent>
            {upcomingReturns.length === 0 ? (
              <p className="text-sm text-muted-foreground">{tc("noResults")}</p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{tb("customer")}</TableHead>
                    <TableHead>{tb("equipment")}</TableHead>
                    <TableHead>{tb("returnDate")}</TableHead>
                    <TableHead>{tb("totalAmount")}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {upcomingReturns.map((booking) => (
                    <TableRow key={booking.id}>
                      <TableCell className="font-medium">
                        {booking.customerName}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {booking.equipmentNames.slice(0, 2).join(", ")}
                        {booking.equipmentNames.length > 2 &&
                          ` +${booking.equipmentNames.length - 2}`}
                      </TableCell>
                      <TableCell>{formatDate(booking.endDate)}</TableCell>
                      <TableCell>
                        {formatCurrency(booking.totalPrice)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
