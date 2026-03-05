"use client";

import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";
import { Loader2, Stethoscope, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { z } from "zod";
import useFetch from "@/hooks/user-fetch";
import { setUserRole } from "@/actions/onboarding";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@radix-ui/react-label";
import { SPECIALTIES } from "@/lib/specialities";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const doctorFormSchema = z.object({
  specialization: z.string().min(1, "Speciality is required."),
  experienceYears: z
    .number()
    .min(1, "Experience must be at least 1 year.")
    .max(70, "Experience cannot exceed 70 years."),
  credentials: z
    .string()
    .url("Invalid URL for credentials.")
    .min(1, "Credentials URL is required."),
  description: z
    .string()
    .min(20, "Description must be at least 20 characters long.")
    .max(1000, "Description cannot exceed 1000 characters."),
});

const OnboardingPage = () => {
  const [step, setStep] = useState("choose-role");
  const router = useRouter();

  const { loading, data, fn: submitUserRole } = useFetch(setUserRole);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm({
    resolver: zodResolver(doctorFormSchema),
    defaultValues: {
      specialization: "",
      experienceYears: undefined,
      credentials: "",
      description: "",
    },
  });

  const specialityValue = watch("specialization");

  const handlePatientSelection = async () => {
    if (loading) return;

    const fromData = new FormData();
    fromData.append("role", "USER");
    await submitUserRole(fromData);
  };

  useEffect(() => {
    if (data && data?.success) {
      toast.success("Role Selected!");
      router.push(data.redirect);
    }
  }, [data]);

  const onDoctorSubmit = async (data) => {
    if (loading) return;

    const fromData = new FormData();
    fromData.append("role", "DOCTOR");
    fromData.append("specialization", data.specialization);
    fromData.append("experienceYears", data.experienceYears.toString());
    fromData.append("credentials", data.credentials);
    fromData.append("description", data.description);

    await submitUserRole(fromData);
  };

  if (step === "choose-role") {
    return (
      <div className="grid grib-cols-1 md:grid-cols-2 gap-6">
        <Card
          onClick={() => !loading && handlePatientSelection()}
          className="border-blue-300 hover:border-blue-900 cursor-pointer transition-all"
        >
          <CardContent className="pt-6 pb-6 flex flex-col items-center text-center">
            <div className="p-4 border-2 border-teal-300 rounded-full mb-4">
              <User className="h-8 w-8 text-blue-500" />
            </div>
            <CardTitle className="text-xl font-semibold text-blue-500 mb-2">
              Join as a Patient
            </CardTitle>
            <CardDescription className="mb-4 text-blue-900">
              Booking appointments, consult with doctors, and manage your
              healthcare journey
            </CardDescription>
            <Button
              className="w-full mt-2 bg-blue-600 hover:bg-blue-900 text-white"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Processing...
                </>
              ) : (
                "Continue as Patient"
              )}
            </Button>
          </CardContent>
        </Card>

        <Card
          onClick={() => !loading && setStep("doctor-form")}
          className="border-blue-300 hover:border-blue-900 cursor-pointer transition-all"
        >
          <CardContent className="pt-6 pb-6 flex flex-col items-center text-center">
            <div className="p-4 border-2 border-teal-300 rounded-full mb-4">
              <Stethoscope className="h-8 w-8 text-blue-500" />
            </div>
            <CardTitle className="text-xl font-semibold text-blue-500 mb-2">
              Join as a Doctor
            </CardTitle>
            <CardDescription className="mb-4 text-blue-900">
              Create a professional profile, schedule your availability, and
              provide consultations.
            </CardDescription>
            <Button
              disabled={loading}
              className="w-full mt-2 bg-blue-600 hover:bg-blue-900 text-white"
            >
              Continue as a Doctor
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (step === "doctor-form") {
    return (
      <Card className="border-blue-900">
        <CardContent className="pt-6">
          <div className="mb-6">
            <CardTitle className="text-2xl font-bold text-blue-500 mb-2">
              Complete Your Doctor Profile
            </CardTitle>
            <CardDescription>
              Please provide your professional detail for verification
            </CardDescription>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit(onDoctorSubmit)}>
            <div className="space-y-2">
              <Label htmlFor="specialization">Medical Speciality</Label>
              <Select
                value={specialityValue}
                onValueChange={(value) => setValue("specialization", value)}
              
              >
                <SelectTrigger id="specialization">
                  <SelectValue placeholder="Select your speciality." />
                </SelectTrigger>
                <SelectContent>
                  {SPECIALTIES.map((spec) => (
                      <SelectItem key={spec.name} value={spec.name} >
                        <div className="flex items-center gap-2">
                          <span className="text-blue-600">{spec.icon}</span>
                          {spec.name}
                        </div>
                      </SelectItem>
                    ))}
                    
                </SelectContent>
              </Select>
              {errors.specialization && (
                <p className="text-sm font-medium text-red-500 mt-1">
                  {errors.specialization.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="experienceYears">Years of Experience</Label>
              <Input
                id="experienceYears"
                type="number"
                placeholder="e.g. 5"
                {...register("experienceYears", { valueAsNumber: true })}
              />
              {errors.experienceYears && (
                <p className="text-sm font-medium text-red-500 mt-1">
                  {errors.experienceYears.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="credintials">Credentials URL</Label>
              <Input
                id="credintials"
                type="url"
                placeholder="e.g. https://www.example.com/my-medical-degree.pdf"
                {...register("credentials")}
              />
              {errors.credentials && (
                <p className="text-sm font-medium text-red-500 mt-1">
                  {errors.credentials.message}
                </p>
              )}
              <p className="text-sm text-muted-foreground">
                Please provide a link to your medical degree or certification.
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description of Your Services</Label>
              <Textarea
                id="description"
                placeholder="Describe your professional background, services, and approach to patient care..."
                rows="4"
                {...register("description")}
              />
              {errors.description && (
                <p className="text-sm font-medium text-red-500 mt-1">
                  {errors.description.message}
                </p>
              )}
            </div>

            <div className="pt-2 flex items-center justify-between">
              <Button
                type="button"
                variant="outline"
                onClick={() => setStep("choose-role")}
                className="border-blue-500"
                disabled={loading}
              >
                Back
              </Button>
              <Button
                type="submit"
                className="bg-blue-500 hover:bg-blue-900 text-white"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Submit for Verification"
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    );
  }
};

export default OnboardingPage;
