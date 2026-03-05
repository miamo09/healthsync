import React from "react";
import { User, Star, Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const DoctorCard = ({ doctor }) => {
  return (
    <Card className="bg-background border-blue-500 hover:border-blue-900 transition-all">
      <CardContent className="pt-4">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 round-full flex items-center justify-center flex-shrink-0">
            {doctor.imageURL ? (
              <img
                src={doctor.imageURL}
                alt={doctor.name}
                className="w-12 h-12 rounded-full object-cover"
              />
            ) : (
              <User className="h-6 w-6 text-blue-500" />
            )}
          </div>

          <div>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                <h3 className="font-medium text-blue-500 text-lg">{doctor.name}</h3>
                <Badge
                    variant="outline"
                    className="text-blue-500 self-start"
                >
                    <Star className="h-4 w-4 mr-1" />
                    Verified
                </Badge>
            </div>

            <p className="text-sm text-muted-foreground mb-1">
                {doctor.specialization} . {doctor.experienceYears} years of experience
            </p>

            <div className="mt-4 line-clamp-2 text-sm text-muted-foreground mb-4">
                {doctor.description}
            </div>

            <Button
                asChild
                className = "w-full bg-blue-500 hover:bg-blue-900 text-white mt-2:"
                >
                    <Link href={`/doctors/${doctor.specialization}/${doctor.id}`}>
                    <Calendar className="h-4 w-4 mr-2"/>
                    View Profile & Book
                    </Link>
                </Button>


          </div>


        </div>
      </CardContent>
    </Card>
  );
};

export default DoctorCard;
