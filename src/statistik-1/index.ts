
import * as LinkList from "../common/link-list.js";

const linkListTodo: LinkList.linkListItem[] = [
	{
		title: "Bedingte Wahrscheinlichkeiten",
		short: "Was sagt mir P(A|B) und wie kann ich es berechnen?",
		type: "download",
		href: "bedingte_wahrscheinlichkeiten.pdf"
	}, {
		title: "Venn-Diagramme",
		short: "Wie Mengen- bzw. Venn-Diagramme (bedingte) Wahrscheinlichkeiten visualisieren.",
		type: "download",
		href: "venn_diagramme.pdf"
	}, {
		title: "Regressionsgerade: Punkt-Steigungs-Form und z-Transformation",
		short: "Zusammenhänge und Bedeutung von diversen Gleichungen zur Regressionsgerade.",
		type: "download",
		href: "regression_punkt_steigung.pdf"
	}, {
		title: "Hindernisse in Statistik",
		short: "Visuelle Unterstützung zur Umfrage zu Zielen dieser Seite. Nicht zum Lernen relevant.",
		type: "download",
		href: "hindernisse_in_statistik.pdf"
	}, {
		title: "Normalverteilungstabelle",
		short: "Wie wir P( Z &le; z ) und schwierigeres nachschlagen.",
		type: "link",
		href: "nv-tabelle/nv-tabelle.html"
	}
];

LinkList.writeLinkList( linkListTodo );
