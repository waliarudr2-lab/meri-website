import { useState } from "react";
import PageHero from "@/components/layout/PageHero";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { FileText, CheckCircle2, HelpCircle, FileSignature, Wallet } from "lucide-react";

const applicationSchema = z.object({
  studentName: z.string().min(2, "Student name is required"),
  parentName: z.string().min(2, "Parent/Guardian name is required"),
  email: z.string().email("Valid email is required"),
  phone: z.string().min(10, "Valid 10-digit phone number required").max(10),
  classApplying: z.string().min(1, "Please select a class"),
  message: z.string().optional(),
});

type ApplicationFormValues = z.infer<typeof applicationSchema>;

export default function Admission() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ApplicationFormValues>({
    resolver: zodResolver(applicationSchema),
    defaultValues: {
      studentName: "",
      parentName: "",
      email: "",
      phone: "",
      classApplying: "",
      message: "",
    },
  });

  function onSubmit(data: ApplicationFormValues) {
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      console.log("Form Data:", data);
      toast({
        title: "Application Submitted Successfully",
        description: "Our admission counselor will contact you shortly.",
        variant: "default",
      });
      form.reset();
      setIsSubmitting(false);
    }, 1500);
  }

  const steps = [
    { title: "Registration", desc: "Fill the online enquiry form or visit the school reception to procure the registration form.", icon: FileSignature },
    { title: "Submission", desc: "Submit the filled form along with the required documents and registration fee.", icon: FileText },
    { title: "Interaction / Assessment", desc: "An informal interaction for Pre-Primary, and a basic assessment test for Class I onwards.", icon: HelpCircle },
    { title: "Fee Payment", desc: "Upon selection, deposit the admission fee to confirm the seat.", icon: Wallet },
    { title: "Enrollment", desc: "Welcome to DAV! Receive the admission number, uniform details, and book list.", icon: CheckCircle2 },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <PageHero 
        title="Admissions" 
        breadcrumb={[{ label: "Admissions" }]} 
      />

      <div className="container mx-auto px-4 md:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-12">
          
          {/* Left Col: Info */}
          <div className="xl:col-span-2 space-y-16">
            
            {/* Process */}
            <section>
              <div className="inline-flex items-center gap-2 text-primary font-bold tracking-wider uppercase text-sm mb-2">
                <span className="w-8 h-0.5 bg-primary"></span>
                Step-by-Step
              </div>
              <h2 className="text-3xl font-serif font-bold text-secondary mb-8">Admission Process 2026-27</h2>
              
              <div className="space-y-6">
                {steps.map((step, i) => (
                  <div key={i} className="flex gap-6 items-start bg-white p-6 rounded-xl border border-border shadow-sm">
                    <div className="w-12 h-12 rounded-full bg-accent text-primary flex items-center justify-center shrink-0 font-bold text-lg border border-primary/20">
                      {i + 1}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-secondary mb-2 flex items-center gap-2">
                        {step.title}
                      </h3>
                      <p className="text-muted-foreground">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Docs & Eligibility */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="border-border shadow-sm">
                <CardHeader className="bg-secondary text-white rounded-t-xl">
                  <CardTitle>Required Documents</CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <ul className="space-y-3">
                    {[
                      "Birth Certificate (issued by Municipal Corp)",
                      "Aadhar Card of Student and Parents",
                      "Passport size photographs (4 copies)",
                      "Previous class report card (Class II onwards)",
                      "Original School Leaving Certificate (TC)",
                      "Category Certificate (if applicable)"
                    ].map((doc, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <span>{doc}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-border shadow-sm">
                <CardHeader className="bg-secondary text-white rounded-t-xl">
                  <CardTitle>Age Eligibility</CardTitle>
                </CardHeader>
                <CardContent className="pt-6">
                  <p className="text-sm text-muted-foreground mb-4">As on 31st March of the academic year:</p>
                  <ul className="space-y-3">
                    {[
                      { class: "Nursery", age: "3 to 4 years" },
                      { class: "LKG", age: "4 to 5 years" },
                      { class: "UKG", age: "5 to 6 years" },
                      { class: "Class I", age: "6 to 7 years" }
                    ].map((req, i) => (
                      <li key={i} className="flex items-center justify-between border-b border-border pb-2 last:border-0">
                        <span className="font-semibold text-secondary">{req.class}</span>
                        <span className="text-sm text-muted-foreground">{req.age}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
            
            {/* Fee Info */}
            <section>
              <h2 className="text-2xl font-serif font-bold text-secondary mb-6">Fee Structure overview</h2>
              <div className="bg-accent rounded-xl p-6">
                <p className="text-muted-foreground mb-4">The fee structure is designed to be affordable while ensuring the provision of quality education and world-class facilities. The detailed fee structure can be obtained from the school accounts office.</p>
                <div className="flex flex-wrap gap-3">
                  <Button variant="outline" className="bg-white text-sm">Download Fee Structure PDF</Button>
                  <Button variant="outline" className="bg-white text-sm">Download Admission Form</Button>
                </div>
              </div>
            </section>

          </div>

          {/* Right Col: Form */}
          <div className="xl:col-span-1">
            <div className="sticky top-28">
              <Card className="border-none shadow-xl bg-white">
                <CardHeader className="bg-primary text-primary-foreground rounded-t-xl text-center pb-6">
                  <CardTitle className="text-2xl font-serif">Apply Now</CardTitle>
                  <p className="text-primary-foreground/80 text-sm mt-2">Submit this enquiry form and we'll get back to you.</p>
                </CardHeader>
                <CardContent className="p-6">
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                      <FormField
                        control={form.control}
                        name="studentName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Student Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter student's full name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="parentName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Parent/Guardian Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter parent's name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Phone Number</FormLabel>
                              <FormControl>
                                <Input placeholder="10-digit mobile" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        <FormField
                          control={form.control}
                          name="classApplying"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Class</FormLabel>
                              <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select class" />
                                  </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                  <SelectItem value="nursery">Nursery</SelectItem>
                                  <SelectItem value="lkg">LKG</SelectItem>
                                  <SelectItem value="ukg">UKG</SelectItem>
                                  <SelectItem value="class1-5">Classes I - V</SelectItem>
                                  <SelectItem value="class6-8">Classes VI - VIII</SelectItem>
                                  <SelectItem value="class9-10">Classes IX - X</SelectItem>
                                  <SelectItem value="class11-12">Classes XI - XII</SelectItem>
                                </SelectContent>
                              </Select>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email Address</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter email address" type="email" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Any Queries? (Optional)</FormLabel>
                            <FormControl>
                              <Textarea placeholder="Type your message here..." className="resize-none" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <Button type="submit" className="w-full bg-secondary hover:bg-secondary/90 text-white h-12 text-lg" disabled={isSubmitting}>
                        {isSubmitting ? "Submitting..." : "Submit Enquiry"}
                      </Button>
                    </form>
                  </Form>
                </CardContent>
              </Card>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
