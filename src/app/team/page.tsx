
'use client';

import { facultyMentors, studentLeads, teamMembers, websiteAdministrator } from "@/lib/placeholder-data";
import { TeamMemberCard } from "./components/team-member-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
    },
  },
};

export default function TeamPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <motion.h1 
        className="text-4xl md:text-5xl font-bold text-center mb-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Meet the Team
      </motion.h1>
      <motion.p 
        className="text-xl text-muted-foreground text-center mb-16 max-w-3xl mx-auto"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        The driving force behind our innovation. A dedicated group of mentors and students passionate about technology.
      </motion.p>

      {/* Faculty Mentors */}
      <section className="mb-16">
        <motion.h2 
          className="text-3xl font-bold mb-8 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
        >
          Faculty Mentors
        </motion.h2>
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {facultyMentors.map((member) => (
            <motion.div key={member.id} variants={itemVariants}>
              <TeamMemberCard member={member} />
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Student Leads */}
      <section className="mb-16">
        <motion.h2 
          className="text-3xl font-bold mb-8 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
        >
          Student Leads
        </motion.h2>
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-4xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {studentLeads.map((member) => (
            <motion.div key={member.id} variants={itemVariants}>
              <TeamMemberCard member={member} />
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Team Members */}
      <section>
        <motion.h2 
          className="text-3xl font-bold mb-8 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
        >
          Core Team Members
        </motion.h2>
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {Object.entries(teamMembers).map(([teamName, members]) => (
             <motion.div key={teamName} variants={itemVariants}>
                <Card className="bg-card/50 h-full">
                  <CardHeader>
                    <CardTitle className="text-primary">{teamName}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {members.map((name) => (
                        <li key={name} className="text-muted-foreground">{name}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
             </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Website Administrator */}
       <section className="mt-16">
        <motion.h2 
          className="text-3xl font-bold mb-8 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
        >
          Website Administrator
        </motion.h2>
        <motion.div 
          className="flex justify-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
        >
            <div className="w-full sm:w-1/2 md:w-1/3 lg:w-1/4">
                <TeamMemberCard member={websiteAdministrator} />
            </div>
        </motion.div>
      </section>
    </div>
  );
}
