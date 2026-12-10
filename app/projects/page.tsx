import type { Metadata } from "next";
import { ProjectsSection } from "@/components/projects-section";

export const metadata: Metadata = {
    title: "Projects - Kesh",
    description: "Systems, tools, hackathon builds and experiments by Keshav Jindal, with live demos and source.",
};

export default function ProjectsPage() {
    return (
        <div className="pt-14">
            <ProjectsSection />
        </div>
    );
}
