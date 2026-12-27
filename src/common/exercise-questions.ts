
export interface ExerciseQuestion {
	/** The question to solve. */
	question: string;
	/** List of Single-Choice options. */
	answers: string[];
	/** Index, which of the answers is correct. */
	solution: number;
	/** If string: Explains the question.
	 * If string[]: Explains (some of) the answers, where the indices match, but elements may be undefined. */
	explanation?: string | Array<string|undefined>;
}

export interface ExerciseTopic {
	topic: string;
	questions: ExerciseQuestion[];
}

/** Renders all exercise topics in the page's exercise app container. */
export function renderExerciseQuestions( topics: ExerciseTopic[] ): void {
	const container = document.querySelector( "[data-exercise-app]" );
	if( !( container instanceof HTMLElement ) ) {
		return;
	}

	let html = '<p>Die Aufgaben sind Single-Choice, es ist nur eine Antwortmöglichkeit korrekt.'
		+ 'Trotzdem sind vor jeder Frage und Antwort ein Feld <button type="button" class="exercise-note" state="0" aria-label="Notiz für Frage/Antwort" title="Nur für Notiz, wird nicht ausgewertet.">&nbsp;</button> für eine Notiz, die nicht ausgewertet wird.</p>';
	html += '<div class="exercise-list">';
	for( let topicIndex = 0; topicIndex < topics.length; topicIndex++ ) {
		const topic = topics[topicIndex];
		html += `<section class="exercise-topic"><h2>${ topic.topic }</h2>`;

		for( let questionIndex = 0; questionIndex < topic.questions.length; questionIndex++ ) {
			const question = topic.questions[questionIndex];
			const radioName = `exercise-${ topicIndex }-${ questionIndex }`;
			const headingId = `${ radioName }-question`;
			html += `<fieldset class="card exercise-question" data-solution="${ question.solution }" aria-labelledby="${ headingId }">`;
			html += `<div class="exercise-question-heading" id="${ headingId }">`;
			html += `<button type="button" class="exercise-note" state="0" aria-label="Notiz für Frage" title="Nur für Notiz, wird nicht ausgewertet.">&nbsp;</button>`;
			html += `<span>${ question.question }</span>`;
			html += '</div>';

			for( let answerIndex = 0; answerIndex < question.answers.length; answerIndex++ ) {
				const answerId = `${ radioName }-answer-${ answerIndex }`;
				html += '<div class="exercise-answer">';
				html += `<button type="button" class="exercise-note" state="0" aria-label="Notiz für Antwort" title="Nur für Notiz, wird nicht ausgewertet.">&nbsp;</button>`;
				html += `<label for="${ answerId }">`;
				html += `<input type="radio" name="${ radioName }" id="${ answerId }" value="${ answerIndex }" />`;
				html += `<span>${ question.answers[answerIndex] }</span>`;
				html += '</label>';
				html += '</div>';
			}

			html += '</fieldset>';
		}

		html += '</section>';
	}
	html += '</div>';
	html += '<button type="button" class="button exercise-check">Antworten überprüfen</button>';
	html += '<p class="exercise-result" aria-live="polite"></p>';

	container.innerHTML = html;

	for( const note of container.querySelectorAll<HTMLButtonElement>( ".exercise-note" ) ) {
		note.addEventListener( "click", () => cycleNote( note ) );
	}

	const checkButton = container.querySelector<HTMLButtonElement>( ".exercise-check" );
	checkButton?.addEventListener( "click", () => checkAnswers( container ) );
}

function checkAnswers( container: HTMLElement ): void {
	const questions = container.querySelectorAll<HTMLFieldSetElement>( ".exercise-question" );
	let correctCount = 0;

	for( const question of questions ) {
		question.classList.remove( "correct", "wrong" );
		const solution = Number( question.dataset.solution );
		const selectedAnswer = question.querySelector<HTMLInputElement>( 'input[type="radio"]:checked' );
		const isCorrect = selectedAnswer !== null && Number( selectedAnswer.value ) === solution;

		question.classList.add( isCorrect ? "correct" : "wrong" );
		if( isCorrect ) {
			correctCount++;
		}
	}

	const result = container.querySelector<HTMLElement>( ".exercise-result" );
	if( !result ) {
		return;
	}
	const maxPoints = questions.length;
	const pointsToPass = maxPoints/2;
	let ans = "Du hast " + correctCount + " von " + questions.length + " Fragen korrekt beantwortet.<br />"

	if( correctCount < pointsToPass ) {
		ans += "Damit hättest du leider unter 50 % korrekt und wärst durchgefallen.";
	} else {
		const grade = 4.0 - ( correctCount - pointsToPass ) / ( maxPoints - pointsToPass ) * ( 4.0 - 1.0 );
		ans += "Die Note beträgt damit circa " + grade.toFixed( 2 ) + ". Glückwunsch!";
	}
	result.innerHTML = ans;
}

function cycleNote( note: HTMLButtonElement ): void {
	const states = [ "&nbsp;", "✓", "×" ]; // '&nbsp;' for orientation of vertical alignment
	const currentIndex = +( note.getAttribute( "state" ) || 0 );
	const nextIndex = ( currentIndex + 1 ) % states.length;
	note.setAttribute( "state", "" + nextIndex );
	note.innerHTML = states[ nextIndex ];
}
