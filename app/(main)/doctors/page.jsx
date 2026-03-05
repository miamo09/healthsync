import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { SPECIALTIES } from "@/lib/specialities";
import PageHeader from "@/components/page-header";

const SpecialitiesPage = () => {
  return (
    <>
      <div className="flex justify-start mb-2">
        <PageHeader backLink={`/`} backLabel={`Back to Home`} />
      </div>
      <div className="flex flex-col items-center justify-center mb-8 text-center">
        <h1 className="text-3xl font-bold text-blue-500 mb-2">
          Find Your Doctor Here
        </h1>
        <p className="text-muted-foreground text-lg">
          Browse by specialty or view all avaliable healthcare providers.
        </p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {SPECIALTIES.map((specialization) => (
          <Link
            key={specialization.name}
            href={`/doctors/${specialization.name}`}
          >
            <Card className="hover:border-blue-900 transition-all cursor-pointer border-blue-200 h-full">
              <CardContent className="p-6 flex flex-col items-center justify-center text-center h-full">
                <div className="border border-blue-700 w-12 h-12 rounded-full bg-blue-200 flex items-center justify-center mb-4">
                  <div className="text-blue-700">{specialization.icon}</div>
                </div>
                <h3 className="font-medium text-blue-500">
                  {specialization.name}
                </h3>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </>
  );
};

export default SpecialitiesPage;
