import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { Mail, Send, CheckCircle2 } from 'lucide-react';
import { SiLinkedin } from 'react-icons/si';
import { SEO } from '@/components/SEO';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Failed to send message');
      }

      setSubmitted(true);
      form.reset();
      
      toast({
        title: "Message Sent!",
        description: "Thanks for reaching out. I'll get back to you soon.",
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to send message';
      toast({
        title: "Error",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <SEO 
        title="Contact - Ken Drazin"
        description="Get in touch with Ken Drazin about CX AI, contact center innovation, or technology consulting opportunities."
        type="website"
      />
      
      <div className="container max-w-6xl mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h1 className="font-headline text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-[0.95] tracking-tight">Get in Touch</h1>
          <p className="text-xl md:text-2xl text-foreground max-w-2xl mx-auto leading-tight">
            Have a question about CX AI, contact center innovation, or want to discuss a project? 
            I'd love to hear from you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Contact Info */}
          <Card className="hover-elevate transition-all duration-300">
            <CardHeader className="p-8">
              <CardTitle className="flex items-center gap-3 text-2xl">
                <Mail className="h-6 w-6 text-primary" />
                Contact Information
              </CardTitle>
              <CardDescription className="text-base">
                Ways to connect with me
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 px-8 pb-8">
              <div>
                <h3 className="text-lg font-semibold mb-2">Email</h3>
                <p className="text-base text-muted-foreground">contact@signalorange.io</p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-2">LinkedIn</h3>
                <a
                  href="https://www.linkedin.com/in/kendrazin/"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="link-contact-linkedin"
                  className="inline-flex items-center gap-2 text-primary hover:underline text-base font-medium"
                >
                  <SiLinkedin className="h-4 w-4" />
                  linkedin.com/in/kendrazin
                </a>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold mb-2">Response Time</h3>
                <p className="text-base text-muted-foreground">I typically respond within 24-48 hours</p>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-2">Topics I Love to Discuss</h3>
                <ul className="list-disc list-inside text-base text-muted-foreground space-y-2">
                  <li>CX AI & Automation</li>
                  <li>Contact Center Innovation</li>
                  <li>Technology Leadership</li>
                  <li>Your Favorite YETI Product or Costco Find</li>
                  <li>Speaking Opportunities</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Contact Form */}
          <Card className="hover-elevate transition-all duration-300">
            <CardHeader className="p-8">
              <CardTitle className="text-2xl">Send a Message</CardTitle>
              <CardDescription className="text-base">
                Fill out the form below and I'll get back to you soon
              </CardDescription>
            </CardHeader>
            <CardContent className="px-8 pb-8">
              {submitted ? (
                <div className="text-center py-12 space-y-6">
                  <CheckCircle2 className="h-20 w-20 text-green-500 mx-auto" />
                  <h3 className="text-2xl font-semibold">Message Sent!</h3>
                  <p className="text-base text-muted-foreground">
                    Thanks for reaching out. I'll get back to you soon.
                  </p>
                  <Button 
                    onClick={() => setSubmitted(false)} 
                    variant="outline"
                    size="lg"
                    data-testid="button-send-another"
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-base font-medium">Name</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Your name" 
                              {...field} 
                              data-testid="input-name"
                              className="h-12 text-base"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-base font-medium">Email</FormLabel>
                          <FormControl>
                            <Input 
                              type="email" 
                              placeholder="your.email@example.com" 
                              {...field}
                              data-testid="input-email"
                              className="h-12 text-base" 
                            />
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
                          <FormLabel className="text-base font-medium">Message</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Tell me about your project, question, or how I can help..."
                              className="min-h-[180px] text-base"
                              {...field}
                              data-testid="input-message"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button 
                      type="submit" 
                      className="w-full" 
                      size="lg"
                      disabled={isSubmitting}
                      data-testid="button-submit"
                    >
                      {isSubmitting ? (
                        <>Sending...</>
                      ) : (
                        <>
                          <Send className="mr-2 h-5 w-5" />
                          Send Message
                        </>
                      )}
                    </Button>
                  </form>
                </Form>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
