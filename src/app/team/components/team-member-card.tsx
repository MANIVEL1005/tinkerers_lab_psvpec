import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Github, Linkedin } from "lucide-react";
import type { TeamMember } from "@/lib/types";

interface TeamMemberCardProps {
  member: TeamMember;
}

export function TeamMemberCard({ member }: TeamMemberCardProps) {
  return (
    <Card className="text-center flex flex-col items-center bg-card/50">
      <CardHeader className="p-0 pt-6">
        <div className="relative w-32 h-32 rounded-full overflow-hidden mx-auto border-4 border-primary/50">
          <Image
            src={member.imageUrl}
            alt={member.name}
            fill
            className="object-cover"
          />
        </div>
      </CardHeader>
      <CardContent className="mt-4">
        <CardTitle className="text-xl">{member.name}</CardTitle>
        <p className="text-primary font-medium">{member.role}</p>
      </CardContent>
      <CardFooter>
        <div className="flex gap-3">
          {member.socials.linkedin && (
            <Button asChild variant="outline" size="icon">
              <Link href={member.socials.linkedin}>
                <Linkedin className="h-4 w-4" />
                <span className="sr-only">LinkedIn</span>
              </Link>
            </Button>
          )}
          {member.socials.github && (
            <Button asChild variant="outline" size="icon">
              <Link href={member.socials.github}>
                <Github className="h-4 w-4" />
                <span className="sr-only">GitHub</span>
              </Link>
            </Button>
          )}
        </div>
      </CardFooter>
    </Card>
  );
}
