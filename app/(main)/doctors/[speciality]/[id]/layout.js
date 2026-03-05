import React from 'react'
import PageHeader from '@/components/page-header';
import { getDoctorById } from '@/actions/appointments';
import { redirect } from 'next/navigation';


export async function generateMetadata({ params }) {
  const { id } = await params;
  const { doctor } = await getDoctorById(id);
  return {
    title: `Dr. ${doctor.name} - MediMeet`,
    description: `Book an appointment with Dr. ${doctor.name}, ${doctor.specialization} specialist with ${doctor.experienceYears} years of experience.`,
  };
}

const DoctorProfileLayout = async ({ children,params }) => { 
  const { id } = await params;
  const { doctor } = await getDoctorById(id);

  if (!doctor) redirect("/doctors");

  return (
    <div className="container mx-auto">
      <PageHeader
        // icon={<Stethoscope />}
        title={"Dr. " + doctor.name}
        backLink={`/doctors/${doctor.specialization}`}
        backLabel={`Back to ${doctor.specialization}`}
      />

      {children}
    </div>
  );
}

export default DoctorProfileLayout