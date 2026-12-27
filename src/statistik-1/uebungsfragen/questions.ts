
import type { ExerciseQuestion, ExerciseTopic } from "../../common/exercise-questions";

export const topics: ExerciseTopic[] = [ {
	topic: "Intro",
	questions: [ {
		question: "Welche dieser Aussagen sind richtig?",
		answers: [
			"Bei Personen bezeichnen wir &bdquo;Variablen&ldquo; als &bdquo;Merkmale&ldquo; und &bdquo;Werte&ldquo; als &bdquo;Merkmalsausprägungen&ldquo;.",
			"Die Variablen &bdquo;Klausurnote&ldquo; mit dem Wertebereich {1.0, 1.3, 1.7, &hellip;} hat Nachkommastellen und ist daher kontinuierlich / stetig.",
			"Variablen werden immer Zahlen zugeordnet (numerisch kodiert), um damit zu rechnen, z.B. Mittelwerte zu bestimmen",
			"Nur (a) und (b) sind richtig.",
			"Nur (a) und (c) sind richtig.",
			"Alle Aussagen (a) bis (c) sind richtig.",
		],
		solution: 0,
		explanation: [
			undefined,
			"Falsch. Es ist irrelevant, dass diese Noten keine natürlichen Zahlen sind. Schulnoten sind diskret (= nicht kontinuierlich = nicht stetig), denn es gibt nichts zwischen 1.0 und 1.3, erst recht keine Note 3.14159&hellip;.",
			"Doppelt falsch. Erstens werden hier nicht Variablen (z.B. Lieblingstier, Augenfarbe) gemeint sein, sondern Variablenausprägungen werden kodiert, z.B. {0: Katze, 1: Hund, &hellip;}. Zweitens rechnen wir (mindestens) auf Nominalskala nicht mit den Codierungen, und nutzen sie teils nur für bessere Handhabung im Statistikprogramm.",
		],
	} ]
}, {
	topic: "Skalenniveaus",
	questions: [ {
		question: "Welche dieser Aussagen sind richtig?",
		answers: [
			"Auf Ordinalskalenniveau ist eine lineare Transformation der Form x'=a+b·x mit b>0 zulässig.",
			"Auf Intervallskalenniveau kann eine Aussage gültig sein wie &bdquo;Der Unterschied zwischen A und B ist doppelt so hoch wie zwischen C und D &ldquo;.",
			"Auf Ordinalskalenniveau kann eine Aussage gültig sein wie &bdquo;Der Unterschied zwischen A und B ist kleiner als der zwischen A und C &ldquo;.",
			"Nur (a) und (b) sind richtig.",
			"Nur (a) und (c) sind richtig.",
			"Alle Aussagen (a) bis (c) sind richtig.",
		],
		solution: 5,
		explanation: [
			"Korrekt. Auf Ordinalskalenniveau ist jede ordnungserhaltende Transformation erlaubt. Jede lineare Transformation dieser Form ist ordnungserhaltend, ähnlich wie jeder Daumen ein Finger ist.",
			"Korrekt. Zum Beispiel ist der Unterschied zwischen 14:00 und 14:40 Uhr doppelt so hoch wie zwischen 15:10 und 15:30 Uhr.",
			"Korrekt. Zum Beispiel ist der Unterschied zwischen einem Kreismeister und einem Bundesmeister kleiner als der Unterschied zwischen einem Kreismeister und einem Nationalen Meister.",
		],
	}, {
		question: "Welche dieser Transformationen sind bei einer Intervallskala zulässig?",
		answers: [
			"x' = ( x - &mu; ) / &sigma; mit &sigma; > 0",
			"x' = a + b · x² mit b > 0",
			"x' = x + x",
			"Nur (a) und (b) sind richtig.",
			"Nur (a) und (c) sind richtig.",
			"Alle Aussagen (a) bis (c) sind falsch.",
		],
		solution: 4,
		explanation: [
			"Korrekt. Das ließe sich umformen in x' = a + b · x mit b = 1 / &sigma > 0.",
			"Falsch. Das Verhältnis von Differenzen geht durch das nicht-lineare x² verloren.",
			"Korrekt. Das ließe sich umformen in x' = a + b · x mit (a = 0 und) b = 2 > 0.",
		],
	} ]
} ];
