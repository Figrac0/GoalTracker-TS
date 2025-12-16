import { ReactNode } from "react";

type HintBoxProp = {
    mode: "hint";
    children: ReactNode;
};

type WarningBoxProps = {
    mode: "warning";
    severity: "low" | "medium" | "high";
    children: ReactNode;
};

type InfoBoxProp = HintBoxProp | WarningBoxProps;

export default function InfoBox(props: InfoBoxProp) {
    const { children, mode } = props;
    if (mode === "hint") {
        return (
            <aside className="infobox infobox-hint">
                <p>{children}</p>
            </aside>
        );
    }

    return (
        <aside className={`infobox infobox-warning warning--${props.severity}`}>
            <h2>Warning!</h2>
            <p>{children}</p>
        </aside>
    );
}
