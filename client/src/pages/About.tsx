import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Mail, Linkedin } from "lucide-react";
import { SiLinkedin } from "react-icons/si";
import { SEO } from "@/components/SEO";

export default function About() {
  const skills = [
    "CX AI",
    "Contact Centers",
    "Leadership",
    "Strategy",
    "Omnichannel",
    "Platform Migration",
    "Team Building",
    "Customer Analytics",
  ];

  return (
    <div className="min-h-screen">
      <SEO title="About Me" description="Learn about Ken Drazin's expertise in CX AI, contact center innovation, and technology leadership." />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <div className="flex flex-col md:flex-row gap-8 items-start mb-8">
              <div className="w-48 h-48 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                <img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop"
                  alt="Ken Drazin"
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>

              <div className="flex-1">
                <h1 className="font-headline text-4xl sm:text-5xl font-bold tracking-tight mb-4">
                  About Me
                </h1>
                <p className="text-xl text-muted-foreground mb-6">
                  Transforming customer experience through innovative technology and strategic leadership
                </p>

                <div className="flex flex-wrap gap-3 mb-6">
                  <a
                    href="https://www.linkedin.com/in/kendrazin/"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="button-linkedin"
                  >
                    <Button variant="outline" className="gap-2">
                      <SiLinkedin className="h-4 w-4" />
                      LinkedIn Profile
                    </Button>
                  </a>
                  <a href="mailto:ken.drazin@gmail.com" data-testid="button-email">
                    <Button className="gap-2">
                      <Mail className="h-4 w-4" />
                      Work With Me
                    </Button>
                  </a>
                </div>
              </div>
            </div>

            <div className="prose prose-lg max-w-none">
              <p className="text-lg leading-relaxed">
                I'm a customer experience leader with a passion for leveraging AI and innovative technology to transform how organizations connect with their customers. With extensive experience in contact center operations, platform migrations, and team leadership, I help companies navigate the evolving landscape of customer service.
              </p>

              <p className="text-lg leading-relaxed mt-4">
                Throughout my career, I've led major digital transformation initiatives, implemented AI-powered solutions that have measurably improved customer satisfaction, and built high-performing teams that consistently exceed expectations. I believe that the future of customer experience lies at the intersection of cutting-edge technology and genuine human empathy.
              </p>

              <p className="text-lg leading-relaxed mt-4">
                When I'm not working on CX innovation, you'll find me exploring new cities as a digital nomad, optimizing my productivity workflows, or testing the latest gear (I'm a bit of a YETI enthusiast). I'm always eager to connect with fellow CX professionals and technology leaders who share a passion for pushing the boundaries of what's possible.
              </p>
            </div>
          </div>

          <div className="mb-12">
            <h2 className="font-headline text-2xl font-bold tracking-tight mb-6">Areas of Expertise</h2>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill) => (
                <Badge key={skill} variant="secondary" className="text-base px-4 py-2">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>

          <div className="glass-panel rounded-lg p-8">
            <h2 className="font-headline text-2xl font-bold tracking-tight mb-4">Let's Connect</h2>
            <p className="text-muted-foreground mb-6">
              I'm always interested in discussing CX innovation, AI implementation strategies, or potential collaboration opportunities. Feel free to reach out!
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="mailto:ken.drazin@gmail.com" data-testid="button-contact-email">
                <Button className="gap-2">
                  <Mail className="h-4 w-4" />
                  ken.drazin@gmail.com
                </Button>
              </a>
              <a
                href="https://www.linkedin.com/in/kendrazin/"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="button-contact-linkedin"
              >
                <Button variant="outline" className="gap-2">
                  <Linkedin className="h-4 w-4" />
                  Connect on LinkedIn
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
