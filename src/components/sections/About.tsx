import { SectionWrapper } from "@/components/shared/SectionWrapper";
import { personalInfo } from "@/data/personal";

export function About() {
  const { education } = personalInfo;

  return (
    <SectionWrapper id="about" title="About">
      <div className="grid items-start gap-10 md:grid-cols-[200px_1fr]">
        <div className="flex justify-center md:justify-start">
          <img
            src={personalInfo.avatarUrl}
            alt={personalInfo.name}
            className="h-44 w-44 shrink-0 rounded-full border-4 border-border object-cover object-top"
          />
        </div>

        <div className="space-y-6">
          <div>
            <h3 className="mb-2 text-base font-semibold uppercase tracking-wider text-muted-foreground">
              Education
            </h3>
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-semibold">{education.school}</p>
                <p className="text-base text-muted-foreground">
                  {education.degree}
                </p>
              </div>
              <p className="shrink-0 text-base text-muted-foreground">
                {education.startDate} &ndash; {education.endDate} &middot;{" "}
                {education.location}
              </p>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
