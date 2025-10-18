import { facultyMentors, studentLeads, teamMembers, websiteAdministrator } from "@/lib/placeholder-data";
import { TeamMemberCard } from "./components/team-member-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TeamPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
        Meet the Team
      </h1>
      <p className="text-xl text-muted-foreground text-center mb-16 max-w-3xl mx-auto">
        The driving force behind our innovation. A dedicated group of mentors and students passionate about technology.
      </p>

      {/* Faculty Mentors */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-8 text-center">Faculty Mentors</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {facultyMentors.map((member) => (
            <TeamMemberCard key={member.id} member={member} />
          ))}
        </div>
      </section>

      {/* Student Leads */}
      <section className="mb-16">
        <h2 className="text-3xl font-bold mb-8 text-center">Student Leads</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {studentLeads.map((member) => (
            <TeamMemberCard key={member.id} member={member} />
          ))}
        </div>
      </section>

      {/* Team Members */}
      <section>
        <h2 className="text-3xl font-bold mb-8 text-center">Core Team Members</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {Object.entries(teamMembers).map(([teamName, members]) => (
            <Card key={teamName} className="bg-card/50">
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
          ))}
        </div>
      </section>

      {/* Website Administrator */}
       <section className="mt-16">
        <h2 className="text-3xl font-bold mb-8 text-center">Website Administrator</h2>
        <div className="flex justify-center">
            <div className="w-full sm:w-1/2 md:w-1/3 lg:w-1/4">
                <TeamMemberCard member={websiteAdministrator} />
            </div>
        </div>
      </section>
    </div>
  );
}
