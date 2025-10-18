
'use client';

import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Github, Linkedin, Instagram, Youtube, Mail } from "lucide-react";
import type { TeamMember } from "@/lib/types";
import { motion } from "framer-motion";


const WhatsAppIcon = () => (
    <svg
      role="img"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className="h-4 w-4"
      fill="currentColor"
    >
      <title>WhatsApp</title>
      <path d="M17.472 14.382c-.297-.149-.88-.436-1.017-.487-.137-.05-.274-.074-.412.074-.138.148-.523.63-.64.757-.118.127-.236.149-.412.05-.176-.1-.747-.274-1.424-.867-.527-.453-.88-1.017-1.017-1.192-.137-.176-.074-.274.05-.412.118-.118.274-.297.412-.412.118-.118.149-.236.236-.393.074-.176.05-.313-.025-.412-.074-.1-.412-1.017-.56-1.424-.138-.383-.274-.313-.412-.313h-.412c-.137 0-.354.05-.523.236-.176.176-.662.63-.662 1.514 0 .88.687 1.758.784 1.876.074.118 1.313 2.015 3.2 2.823.425.176.764.274 1.017.354.313.074.56.05.747-.025.21-.074.88-.354 1.017-.687.137-.333.137-.61.074-.687-.05-.074-.176-.118-.354-.21zM12.012 0C5.385 0 .025 5.36.025 11.987c0 2.09.544 4.062 1.545 5.745L0 24l6.42-1.57c1.65.955 3.575 1.47 5.592 1.47 6.627 0 12.012-5.36 12.012-11.987S18.64 0 12.012 0zm0 21.96c-1.83 0-3.575-.52-5.05-1.448l-.36-.213-3.75.92.935-3.65-.235-.375c-.99-1.57-1.52-3.415-1.52-5.31 0-5.495 4.46-9.954 9.955-9.954 5.495 0 9.955 4.46 9.955 9.954 0 5.495-4.46 9.954-9.955 9.954z" />
    </svg>
);


export function TeamMemberCard({ member }: {member: TeamMember}) {
  return (
     <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      transition={{ duration: 0.2 }}
    >
        <Card className="text-center flex flex-col items-center bg-card/50 h-full overflow-hidden transition-all duration-300 hover:border-primary/80 hover:shadow-xl hover:shadow-primary/20">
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
        <CardContent className="mt-4 flex-grow">
            <CardTitle className="text-xl">{member.name}</CardTitle>
            <p className="text-primary font-medium">{member.role}</p>
        </CardContent>
        <CardFooter className="pb-6">
          {member.socials && Object.keys(member.socials).length > 0 && (
            <div className="flex flex-wrap justify-center gap-3">
              {member.socials.linkedin && (
                  <Button asChild variant="outline" size="icon">
                  <Link href={member.socials.linkedin} target="_blank" rel="noopener noreferrer">
                      <Linkedin className="h-4 w-4" />
                      <span className="sr-only">LinkedIn</span>
                  </Link>
                  </Button>
              )}
              {member.socials.github && (
                  <Button asChild variant="outline" size="icon">
                  <Link href={member.socials.github} target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4" />
                      <span className="sr-only">GitHub</span>
                  </Link>
                  </Button>
              )}
              {member.socials.instagram && (
                  <Button asChild variant="outline" size="icon">
                  <Link href={member.socials.instagram} target="_blank" rel="noopener noreferrer">
                      <Instagram className="h-4 w-4" />
                      <span className="sr-only">Instagram</span>
                  </Link>
                  </Button>
              )}
              {member.socials.youtube && (
                  <Button asChild variant="outline" size="icon">
                  <Link href={member.socials.youtube} target="_blank" rel="noopener noreferrer">
                      <Youtube className="h-4 w-4" />
                      <span className="sr-only">YouTube</span>
                  </Link>
                  </Button>
              )}
              {member.socials.email && (
                  <Button asChild variant="outline" size="icon">
                  <Link href={member.socials.email}>
                      <Mail className="h-4 w-4" />
                      <span className="sr-only">Email</span>
                  </Link>
                  </Button>
              )}
              {member.socials.whatsapp && (
                  <Button asChild variant="outline" size="icon">
                  <Link href={member.socials.whatsapp} target="_blank" rel="noopener noreferrer">
                      <WhatsAppIcon />
                      <span className="sr-only">WhatsApp</span>
                  </Link>
                  </Button>
              )}
            </div>
          )}
        </CardFooter>
        </Card>
    </motion.div>
  );
}
