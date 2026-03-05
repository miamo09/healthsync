"use client";

import { updateDoctorActiveStatus } from "@/actions/admin";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import useFetch from "@/hooks/user-fetch";
import { Ban, Loader2, Search, User } from "lucide-react";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";

const VerifiedDoctors = ({ doctors }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [targetDoctor, setTargetDoctor] = useState(null);

  const filteredDoctors = doctors.filter((doctor) => {
    const query = searchTerm.toLowerCase();
    return (
      doctor.name.toLowerCase().includes(query) ||
      doctor.specialization.toLowerCase().includes(query) ||
      doctor.email.toLowerCase().includes(query)
    );
  });

  const {
    loading,
    data,
    fn: submitStatusUpdate,
  } = useFetch(updateDoctorActiveStatus);

  const handleStatusChange = async (doctor) => {

    const confirmed = window.confirm(
        `Are you sure you want to suspend ${doctor.name}?`
    );

    if (!confirmed || loading) return;

    const formData = new FormData();
    formData.append("doctorID", doctor.id);
    formData.append("suspend", "true");
    
    setTargetDoctor(doctor);
    await submitStatusUpdate(formData);
  };

  useEffect(() => {
    if (data?.success && targetDoctor) {
        toast.success(`Suspended ${targetDoctor.name} successfully!`);
      setTargetDoctor(null);
    }
  }, [data]);


  return (
    <div>
      <Card className="bg-muted/20 border-blue-500">
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <CardTitle className="text-xl font-bold text-blue-500">
                Manage Doctors
              </CardTitle>
              <CardDescription>
                View and manage all verified doctors.
              </CardDescription>
            </div>

            <div className="relative w-full md:w-64">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search Doctors"
                className="pl-8 bg-background border-blue-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>

        <CardContent>
          {filteredDoctors.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              {searchTerm
                ? "No doctors match your search criteria."
                : "No verified doctors found."}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredDoctors.map((doctor) => (
                <Card
                  key={doctor.id}
                  className="bg-background border-blue-500 hover:border-blue-900 transition-all"
                >
                  <CardContent className="p-4">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="bg-muted/20 rounded-full p-2">
                          <User className="h-5 w-5 text-blue-500" />
                        </div>

                        <div>
                          <h3 className="font-medium text-blue-500">
                            {doctor.name}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {doctor.specialization} . {doctor.experienceYears}{" "}
                            years of experience
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 self-end md:self-auto">
                        <Badge
                          variant="outline"
                          className="border-emerald-900/30 text-emerald-400 w-fit"
                        >
                          Active
                        </Badge>

                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleStatusChange(doctor)}
                          className="border border-red-500 bg-white text-red-500 hover:bg-red-700 hover:text-white"
                        >
                          {loading && targetDoctor?.id === doctor.id ? (
                            <Loader2 className="h-4 w-4 mr-1 animate-spin" />
                          ) : (
                            <Ban className="h-4 w-4 mr-1" />
                          )}
                          Suspend
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default VerifiedDoctors;
