// The story behind a project, told in order, with photos from the time.
// People are left unnamed on purpose.

export type StoryImage = { src: string; alt: string; caption: string; width: number; height: number; pixel?: boolean };
export type StoryBeat = { title: string; body: string; image?: StoryImage };

export const stories: Record<string, StoryBeat[]> = {
    luyten: [
        {
            title: "Back to where it started",
            body: "My first hackathon was the UC Berkeley AI Hackathon. It is what got me into software for real, and it is why I helped build BeachHacks at CSULB afterwards. This year I went back for Cal Hacks 13.0 to close the loop.",
            image: { src: "/story/drive.png", alt: "Dry golden hills under low cloud, seen from the road", caption: "On the drive up.", width: 420, height: 236, pixel: true },
        },
        {
            title: "A team that met that week",
            body: "The three of us met the week of the hackathon and got on straight away, and each of us brought something different. We wanted to build something useful in today's agent market, and something that could grow into a full tool after the weekend.",
            image: { src: "/story/calhacks-letters.png", alt: "Large lit letters spelling CAL HACKS above a hall full of tables", caption: "The floor at Cal Hacks 13.0.", width: 440, height: 330, pixel: true },
        },
        {
            title: "Agents that can only ask",
            body: "Luyten runs the month-end close for CFOs at fast-growing AI startups. Worker agents propose the books. A red-team agent pressure-tests every entry, an advisor agent rules on it, and the CFO signs off on anything over $10,000.",
            image: { src: "/story/luyten-needs-your-ok.webp", alt: "The CFO's Needs your OK queue: a $245,000 intercompany elimination with the Advisor's ruling and Confirm and Send back buttons", caption: "The CFO's queue: a $245,000 elimination waiting for a person.", width: 2160, height: 1350 },
        },
        {
            title: "Learning the database on the floor",
            body: "We learned SpacetimeDB at the event, from the people who build it. That is where the approval gate ended up. Rules in the database stop any agent from posting to the ledger on its own, so a prompt that goes wrong gets a refusal.",
            image: { src: "/story/hall-statue.png", alt: "Teams working at folding tables under a tall statue and sponsor banners", caption: "Sponsor row, under the statues.", width: 260, height: 462, pixel: true },
        },
        {
            title: "Two days, very little sleep",
            body: "The build took two days. Between sessions the main screen ran a Clash Royale tournament, and we kept a side project going the whole time: Nijello, an evolved Scrabble auction bot that reached 1st on the SpacetimeDB ScrabbleBot ladder while we worked.",
            image: { src: "/story/hall-screen.png", alt: "A game tournament on the main screen above rows of hackers at tables", caption: "A Clash Royale tournament on the main screen.", width: 260, height: 462, pixel: true },
        },
        {
            title: "What we shipped",
            body: "The repository has 1,085 tests with zero failures, and a full close against live models cost $4.92 to run. The demo closes September for a US parent and a UK subsidiary with problems planted in the books, and every number in the Board Pack traces back to the entries behind it.",
            image: { src: "/story/luyten-board-pack-consolidated.webp", alt: "The consolidated Board Pack for September: a column per company, an Eliminations column and the consolidated total", caption: "The consolidated Board Pack for September.", width: 2160, height: 1350 },
        },
        {
            title: "The result",
            body: "Luyten won the SpacetimeDB sponsor track. It was my first hackathon win, back where my first hackathon was. I brought two things home from that weekend: the win and the flu.",
            image: { src: "/story/palace-night.png", alt: "A domed rotunda lit gold at night, reflected in water", caption: "The Palace of Fine Arts after dark.", width: 280, height: 372, pixel: true },
        },
    ],
};
