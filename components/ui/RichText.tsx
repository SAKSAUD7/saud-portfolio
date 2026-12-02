import { Fragment, type ReactNode } from "react";

/**
 * Renders the lightweight markup used in project descriptions:
 *   **bold**          -> <strong>
 *   a line that is entirely **bold** -> sub-heading
 *   "• item" lines    -> bullet list
 *   "---"             -> divider
 *   blank line        -> paragraph break
 */
function renderInline(text: string): ReactNode[] {
    return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
        part.startsWith("**") && part.endsWith("**") && part.length > 4 ? (
            <strong key={i} className="text-white font-semibold">{part.slice(2, -2)}</strong>
        ) : (
            <Fragment key={i}>{part}</Fragment>
        )
    );
}

export default function RichText({ text }: { text: string }) {
    const blocks: ReactNode[] = [];
    let bullets: string[] = [];
    let paragraph: string[] = [];

    const flushBullets = () => {
        if (!bullets.length) return;
        blocks.push(
            <ul key={`ul-${blocks.length}`} className="space-y-3 my-4">
                {bullets.map((b, i) => (
                    <li key={i} className="flex gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-2.5 shrink-0" />
                        <span>{renderInline(b)}</span>
                    </li>
                ))}
            </ul>
        );
        bullets = [];
    };

    const flushParagraph = () => {
        if (!paragraph.length) return;
        blocks.push(
            <p key={`p-${blocks.length}`} className="my-4">
                {renderInline(paragraph.join(" "))}
            </p>
        );
        paragraph = [];
    };

    for (const raw of text.split("\n")) {
        const line = raw.trim();

        if (!line) {
            flushBullets();
            flushParagraph();
        } else if (/^-{3,}$/.test(line)) {
            flushBullets();
            flushParagraph();
            blocks.push(<hr key={`hr-${blocks.length}`} className="my-8 border-white/10" />);
        } else if (line.startsWith("• ")) {
            flushParagraph();
            bullets.push(line.slice(2));
        } else if (/^\*\*[^*]+\*\*$/.test(line)) {
            flushBullets();
            flushParagraph();
            blocks.push(
                <h3 key={`h-${blocks.length}`} className="text-xl font-bold font-outfit text-white mt-8 mb-2">
                    {line.slice(2, -2)}
                </h3>
            );
        } else {
            flushBullets();
            paragraph.push(line);
        }
    }
    flushBullets();
    flushParagraph();

    return <div className="text-gray-300 leading-relaxed text-lg">{blocks}</div>;
}
