

"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PharmaFlowLogo } from "@/components/icons";
import Link from "next/link";
import { Upload } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useRouter } from "next/navigation";
import { useAuth } from "@/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";

export default function SignupPage() {
    const { toast } = useToast();
    const router = useRouter();
    const auth = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [companyName, setCompanyName] = useState("");
    const [ownerName, setOwnerName] = useState("");
    const [drugLicense, setDrugLicense] = useState("");
    const [ntnNumber, setNtnNumber] = useState("");
    const [address, setAddress] = useState("");
    const [contactPerson, setContactPerson] = useState("");
    const [contactPhone, setContactPhone] = useState("");


    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!auth) return;
        try {
            await createUserWithEmailAndPassword(auth, email, password);
            // In a real app, you would also save the other form data to Firestore here.
            toast({
                title: "Signup Request Submitted",
                description: "Your registration is under review. You will be notified upon approval."
            });
            router.push('/login');
        } catch (error: any) {
             toast({
                variant: "destructive",
                title: "Signup Failed",
                description: error.message,
            });
        }
    }

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/40 py-12">
      <Card className="mx-auto w-full max-w-2xl">
        <CardHeader className="text-center">
            <PharmaFlowLogo className="mx-auto h-12 w-12 text-primary" />
            <CardTitle className="text-2xl font-headline mt-4">Create a Distributor Account</CardTitle>
            <CardDescription>
                Fill out the form below to register. Your account will be activated after Super Admin approval.
            </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSignup} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="grid gap-2">
              <Label htmlFor="company-name">Company Name</Label>
              <Input id="company-name" placeholder="Your Company Inc." required value={companyName} onChange={(e) => setCompanyName(e.target.value)} />
            </div>
             <div className="grid gap-2">
              <Label htmlFor="owner-name">Owner Name</Label>
              <Input id="owner-name" placeholder="Ali Khan" required value={ownerName} onChange={(e) => setOwnerName(e.target.value)} />
            </div>
             <div className="grid gap-2">
              <Label htmlFor="drug-license">Drug License Number</Label>
              <Input id="drug-license" placeholder="DL-12345-XYZ" required value={drugLicense} onChange={(e) => setDrugLicense(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="ntn-number">NTN Number</Label>
              <Input id="ntn-number" placeholder="9876543-2" required value={ntnNumber} onChange={(e) => setNtnNumber(e.target.value)} />
            </div>
             <div className="md:col-span-2 grid gap-2">
              <Label htmlFor="address">Registered Address</Label>
              <Input id="address" placeholder="123 Commercial Area, Faisalabad" required value={address} onChange={(e) => setAddress(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="contact-person">Contact Person</Label> supervising
              <Input id="contact-person" placeholder="Asif Iqbal" required value={contactPerson} onChange={(e) => setContactPerson(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="contact-phone">Contact Phone</Label>
              <Input id="contact-phone" type="tel" placeholder="+92 300 1234567" required value={contactPhone} onChange={(e) => setContactPhone(e.target.value)} />
            </div>
             <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="m@example.com" required value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>

            <div className="md:col-span-2 grid md:grid-cols-2 gap-4">
                 <div className="space-y-2">
                    <Label htmlFor="drug-license-upload">Drug License Copy</Label>
                    <div className="relative border-2 border-dashed rounded-lg p-4 text-center hover:border-primary transition-colors cursor-pointer">
                        <Upload className="mx-auto h-8 w-8 text-muted-foreground mb-2" />
                        <p className="text-sm font-semibold">Upload Document</p>
                        <input id="drug-license-upload" type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                    </div>
                 </div>
                  <div className="space-y-2">
                    <Label htmlFor="ntn-upload">NTN Certificate</Label>
                    <div className="relative border-2 border-dashed rounded-lg p-4 text-center hover:border-primary transition-colors cursor-pointer">
                        <Upload className="mx-auto h-8 w-8 text-muted-foreground mb-2" />
                        <p className="text-sm font-semibold">Upload Document</p>
                        <input id="ntn-upload" type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                    </div>
                 </div>
            </div>
            
            <div className="md:col-span-2">
                <Button type="submit" className="w-full">
                  Submit Registration
                </Button>
            </div>
          </form>
          <div className="mt-4 text-center text-sm">
            Already have an account?{" "}
            <Link href="/login" className="underline">
              Login
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
