"use client";

import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  AlertCircle,
  Calendar,
  ChevronDown,
  ChevronUp,
  Clock,
  FileText,
  Medal,
  Stethoscope,
} from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import SlotPicker from "./slot-picker";
import AppointmentForm from "./appointment-form";

const DoctorProfile = ({ doctor, availableDays }) => {
  const [imgError, setImgError] = useState(false);
  const [useIcon, setUseIcon] = useState(!doctor.imageURL);
  const [showBooking, setShowBooking] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const router = useRouter();
  
  const handleSlotSelect = (slot) => {
    setSelectedSlot(slot);
  };


// Calculating total available slots 
  const totalSlots = availableDays.reduce(
    (total, day) => total + day.slots.length,
    0,
  );

  const toggleBooking = () => {
    setShowBooking(!showBooking);
    if (!showBooking) {
        setTimeout(() => {
          document.getElementById("booking-section")?.scrollIntoView({ behavior: "smooth" });
        }, 100);
    }
  };

  const handleBookingComplete = () => {
    router.push("/appointments");
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Left column - Doctor Photo and Quick Info (fixed on scroll) */}
      <div className="md:col-span-1">
        <div className="md:sticky md:top-24">
          <Card className="border-blue-500">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center text-center">
                <div className="relative w-32 h-32 rounded-full overflow-hidden mb-4 border-4 border-blue-500">
                  {!useIcon ? (
                    <Image
                      src={doctor.imageURL}
                      alt={doctor.name}
                      fill
                      className="object-cover"
                      onError={() => {
                        setImgError(true);
                        setUseIcon(true); // Switch to icon on error
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Stethoscope className="h-16 w-16 text-blue-500" />
                    </div>
                  )}
                </div>

                <h2 className="text-xl font-bold text-blue-500 mb-1">
                  Dr. {doctor.name}
                </h2>

                <Badge
                  variant="outline"
                  className="bg-white border-blue-500 text-blue-500 mb-4"
                >
                  {doctor.specialization}
                </Badge>

                <div className="flex items-center justify-center mb-2">
                  <Medal className="h-4 w-4 text-blue-500 mr-2" />
                  <span className="text-muted-foreground">
                    {doctor.experienceYears} years of experience
                  </span>
                </div>

                <Button 
                onClick={toggleBooking}
                className="w-full text-blue-500 bg-white border-blue-500 hover:bg-blue-900 hover:text-white transition-all">
                  {showBooking ? (
                    <>
                      Hide Booking Details
                      <ChevronUp className="h-4 w-4 ml-2" />
                    </>
                  ) : (
                    <>
                      Book Appointment
                      <ChevronDown className="h-4 w-4 ml-2" />
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Right column - Detailed Info and Booking */}
      <div className="md:col-span-2 space-y-6">
        <Card className="border-blue-500/20">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-blue-500">
              About Dr. {doctor.name}
            </CardTitle>
            <CardDescription>{doctor.specialization}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">{totalSlots > 0} </CardContent>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-blue-500" />
                <h3 className="text-blue-500 font-medium">Description</h3>
              </div>
              <p className="text-muted-foreground whitespace-pre-line">
                {doctor.description}
              </p>
            </div>

            <Separator className="my-6 bg-blue-500" />

            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-blue-400" />
                <h3 className="text-blue-500 font-medium">Availability</h3>
              </div>
              {totalSlots > 0 ? (
                <div className="flex items-center">
                  <Calendar className="h-5 w-5 text-blue-500 mr-2" />
                  <p className="text-muted-foreground">
                    {totalSlots} time slots available for booking over the next
                    4 days.
                  </p>
                </div>
              ) : (
                <Alert>
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    No available slots for the next 4 days. Please check back
                    later.
                  </AlertDescription>
                </Alert>
              )}
            </div>
          </CardContent>
        </Card>


{/* Booking Section */}

        {showBooking && (
          <div id="booking-section">
             <Card className="border-blue-500/20">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-blue-500">
                  Book an Appointment
                </CardTitle>
                <CardDescription>
                  Select a time slot and provide details for your consultation
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                 {totalSlots > 0 ? (
                  <>
                    {/* Slot selection step */}
                    {!selectedSlot && (
                      <SlotPicker
                        days={availableDays}
                        onSelectSlot={handleSlotSelect}
                      />
                    )}

                    {/* Appointment form step */}
                    {selectedSlot && (
                      <AppointmentForm
                        doctorId={doctor.id}
                        slot={selectedSlot}
                        onBack={() => setSelectedSlot(null)}
                        onComplete={handleBookingComplete}
                      />
                    )}
                  </>
                ) : (
                  <div className="text-center py-6">
                    <Calendar className="h-12 w-12 mx-auto text-muted-foreground mb-3" />
                    <h3 className="text-xl font-medium text-blue-500 mb-2">
                      No available slots
                    </h3>
                    <p className="text-muted-foreground">
                      This doctor doesn&apos;t have any available appointmentslots for the next 4 days. Please check back later or try another doctor.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorProfile;
