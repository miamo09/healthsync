import { getPatientAppointments } from "@/actions/patient";
import { Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getCurrentUser } from "@/actions/onboarding";
import PageHeader from "@/components/page-header";
import { redirect } from "next/navigation";
import AppointmentCard from "@/components/appointment-card";

const PatientAppointmentPage = async() => {
    const user = await getCurrentUser();

    if (!user || user.role !== "USER") {
      redirect("/onboarding");
    }

const { appointments, error } = await getPatientAppointments();

  return <div className="container mx-auto px-4 py-8">
    <PageHeader
        icon = {<Calendar/>}
        title = "My Appointments"
        backLink= "/doctors"
        backLabel= "Find Doctors"
    />

    <Card className="border-blue-500">
        <CardHeader>
          <CardTitle className="text-xl font-bold text-blue-500 flex items-center">
            <Calendar className="h-5 w-5 mr-2 text-blue-500" />
            Your Scheduled Appointments
          </CardTitle>
        </CardHeader>
        <CardContent>
          {error ? (
            <div className="text-center py-8">
              <p className="text-red-600">Error: {error}</p>
            </div>
          ) : appointments?.length > 0 ? (
            <div className="space-y-4">
              {appointments.map((appointment) => (
                <AppointmentCard
                  key={appointment.id}
                  appointment={appointment}
                  userRole= "USER"
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Calendar className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
              <h3 className="text-xl font-medium text-blue-500 mb-2">
                No appointments scheduled
              </h3>
              <p className="text-muted-foreground">
                You don&apos;t have any appointments scheduled yet. Browse our
                doctors and book your first consultation.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

  </div>
}

export default PatientAppointmentPage