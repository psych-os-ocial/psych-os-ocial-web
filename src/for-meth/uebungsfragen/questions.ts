
import type { ExerciseQuestion, ExerciseTopic } from "../../common/exercise-questions";

export const topics: ExerciseTopic[] = [ {
	topic: "Intro",
	questions: [ {
		question: "Welche dieser Aussagen sind richtig?",
		answers: [
			"Katzen sind die besseren Hunde.",
			"Hunde sind die besseren Katzen.",
			"Katzen ♥️.",
			"Nur (a) und (b) sind richtig.",
			"Nur (a) und (c) sind richtig.",
			"Alle Aussagen (a) bis (c) sind richtig.",
		],
		solution: 4,
		explanation: [
			undefined,
			"Nein.",
		],
	} ]
} ];
