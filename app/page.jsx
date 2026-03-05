import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
// import { Arrow } from "@radix-ui/react-select";
import { ArrowRight, Check, Mail, MailIcon } from "lucide-react";
import { creditBenefits, features, testimonials } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Stethoscope } from "lucide-react";
import Pricing from "@/components/pricing";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  return (
    <div className="bg-background">
      <section className="relative overflow-hidden py-32">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 *:gap-12 items-center">
            <div className="space-y-8">
              <Badge
                variant="outline"
                className="bg-white-900/30 border-blue-700/30 px-4 py-1 text-blue-400 text-sm font-medium"
              >
                Welcome to HealthSync
              </Badge>

              <h1 className="text-4xl md:text-5xl lg:text-5xl font-bold text-blue-600 leading-tight">
                Connect with Doctors <br />
                <span className="gradient-title"> Anytime, Anywhere.</span>
              </h1>
              <p className="text-muted-foreground text-lg md:text-xl max-w-xl">
                HealthSync is your all-in-one telemedicine platform, offering
                seamless access to healthcare professionals through live chat
                and easy scheduling, and HIPAA-compliant services.
              </p>
              {/* <div className="flex flex-wrap gap-3 pt-3">
                <Badge variant="secondary" className="bg-blue-100 text-blue-700 text-sm">
                  💬 Live Chat Support
                </Badge>
                <Badge variant="secondary" className="bg-blue-100 text-blue-700 text-sm">
                  📅 Easy Scheduling
                </Badge>
                <Badge variant="secondary" className="bg-blue-100 text-blue-700 text-sm">
                  🔒 HIPAA Compliant
                </Badge>
              </div> */}

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  asChild
                  variant="solid"
                  size="lg"
                  className="bg-blue-500 text-white hover:bg-blue-900 hover:text-white"
                >
                  <Link href={"/onboarding"}>
                    Get Started <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-blue-600/30 text-blue-500 hover:bg-muted/80 hover:text-blue-700 hover:border-blue-700"
                >
                  <Link href={"/doctors"}>Find Doctors</Link>
                </Button>
              </div>
            </div>

            <div className="relative h-[400px] lg:h-[500px] rounded-xl overflow-hidden">
              <Image
                src="/banner_5.png"
                alt="Doctor Appointment"
                fill
                priority
                className="object-contain rounded-lg shadow-lg"
              ></Image>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}

      <section className="py-20 bg-muted/80">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold gradient-title mb-4">
              How It Works
            </h2>
            <p className="text-muted-foreground">
              Our platform connects you with licensed healthcare professionals
              through a simple process:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="bg-card border-blue-500/30 transition-all duration-300"
              >
                <CardHeader className="pb-2">
                  <div className="border border-blue-500 p-3 rounded-lg w-fit mb-4">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-xl font-semibold text-blue-700">
                    {feature.title}
                  </CardTitle>
                </CardHeader>

                <CardContent>
                  <p>{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section with green medical styling */}

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge
              variant="outline"
              className="bg-white-900/30 border-blue-700/30 px-4 py-1 text-blue-400 text-sm font-medium mb-4"
            >
              Affordatale Healthcare
            </Badge>

            <h2 className="text-3xl md:text-4xl font-bold gradient-title mb-4">
              Consultation Packages
            </h2>
            <p className="text-muted-foreground">
              Choose from our flexible consultation credit packages to suit your
              healthcare needs.
            </p>
          </div>

          {/* Pricing Table */}

          <Pricing />

          
          <div>
            <Card className="mt-12 bg-white-900/30 border-blue-700/30">
              <CardHeader>
                <CardTitle className="text-xl font-bold gradient-title flex items-center">
                  <Stethoscope className="h-5 w-5 mr-2 text-blue-600" />
                  How Our Credit System Operates
                </CardTitle>
              </CardHeader>

              <CardContent>
                <ul className="space-y-3">
                  {creditBenefits.map((benefit, index) => {
                    return (
                      <li key={index} className="flex items-start">
                        <div className="mr-3 mt-1 bg-blue-600/20 p-1 rounded-full">
                          <Check className="h-4 w-4 text-blue-500 font-bold" />
                        </div>
                        <p
                          className="text-muted-foreground"
                          dangerouslySetInnerHTML={{ __html: benefit }}
                        />
                      </li>
                    );
                  })}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <Badge
              variant="outline"
              className="bg-white-900/30 border-blue-700/30 px-4 py-1 text-blue-400 text-sm font-medium mb-4"
            >
              Success Stories
            </Badge>

            <h2 className="text-3xl md:text-4xl font-bold gradient-title mb-4">
              Reviews
            </h2>
            <p className="text-muted-foreground mb-4">
              Hear from our satisfied patients and healthcare providers about
              their experiences with HealthSync.
            </p>

            <Button
              className="bg-blue-500 text-white hover:bg-blue-900 hover:text-white"
              asChild
            >
              <Link href={"/contact-support"}>
                Sent Review <Mail />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => {
              return (
                <Card
                  key={index}
                  className="border-blue-500/30 hover:border-blue-800/40 transition-all duration-300"
                >
                  <CardContent className="pt-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 rounded-full bg-blue-600/20 flex items-center justify-center mr-4">
                        <span className="text-blue-600 font-bold">
                          {testimonial.initials}
                        </span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-blue-700">
                          {testimonial.name}
                        </h4>
                        <p>{testimonial.role}</p>
                      </div>
                    </div>
                    <p className="text-muted-foreground">
                      &quot;{testimonial.quote}&quot;
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="bg-gradient-to-b from-blue-900 to-cyan-400 text-white shadow-lg">
            <CardContent className="p-8 md:p-12 lg:p-16 relative overflow-hidden">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                  Ready to Take Control of Your Health?
                </h2>
                <p className="text-lg text-muted-foreground  text-white mb-8">
                  Join HealthSync today and experience the future of healthcare
                  at your fingertips. Get started now!
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    size="lg"
                    className="bg-white text-blue-500 hover:bg-blue-100"
                    asChild
                  >
                    <Link href={"/sign-up"}>Sign Up Now</Link>
                  </Button>

                  <Button
                    size="lg"
                    className="bg-white text-blue-700 hover:bg-blue-100"
                    asChild
                  >
                    <Link href={"/pricing"}>View Pricing</Link>
                  </Button>

                  <Button
                    size="lg"
                    className="bg-white text-blue-700 hover:bg-blue-100"
                    asChild
                  >
                    <Link href={"/contact-support"}>Support</Link>
                  </Button>

                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
