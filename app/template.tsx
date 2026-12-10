// A template remounts on every navigation, so each page wipes in like a turned panel.
export default function Template({ children }: { children: React.ReactNode }) {
    return <div className="page-wipe">{children}</div>;
}
