import type { Metadata } from "next";
import { ProjectsSection } from "@/components/projects-section";

export const metadata: Metadata = {
    title: "Projects terminal - Kesh",
    description: "Browse Keshav Jindal's projects from a shell: ls, cat, filter and open.",
};

export default function ProjectsTerminalPage() {
    return (
        <div className="pt-14">
            <ProjectsSection />
        </div>
    );
}
