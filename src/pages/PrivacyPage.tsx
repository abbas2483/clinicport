import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Shield, Mail } from "lucide-react";

const PrivacyPage = () => {
  return (
    <div className="min-h-screen">
      <Navigation />

      <section className="scroll-mt-24 bg-background py-20 sm:py-24">
        <div className="mx-auto w-full max-w-4xl px-4 sm:px-6">
          <div className="mb-12 text-center">
            <Shield className="mx-auto mb-4 h-12 w-12 text-primary" />
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Privacy Policy
            </h1>
            <p className="text-muted-foreground">
              Your privacy and the security of your medical information is our
              top priority.
            </p>
          </div>

          <div className="prose prose-lg max-w-none">
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Information We Collect</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>
                  We collect information to provide you with the best possible
                  cardiac care:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    Personal identification information (name, address, phone
                    number)
                  </li>
                  <li>Medical history and current health information</li>
                  <li>Insurance and billing information</li>
                  <li>Appointment and treatment records</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="mb-8">
              <CardHeader>
                <CardTitle>How We Use Your Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>Your information is used exclusively for:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Providing medical care and treatment</li>
                  <li>Scheduling appointments and follow-ups</li>
                  <li>Processing insurance claims and billing</li>
                  <li>Communicating important health information</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Information Security</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  We employ industry-standard security measures and comply with
                  HIPAA regulations to protect your personal and medical
                  information. All data is encrypted and stored securely with
                  limited access only to authorized medical personnel.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="mt-12 text-center">
            <Button asChild>
              <Link to="/contact">
                <Mail className="h-4 w-4 mr-2" />
                Contact Us About Privacy
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PrivacyPage;
