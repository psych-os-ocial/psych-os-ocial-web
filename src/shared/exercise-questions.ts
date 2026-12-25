
export interface ExerciseQuestion {
	id: string;
	topic: string;
	question: string;
}

export function renderExerciseQuestions( questions: ExerciseQuestion[] ): void {
	const app = document.querySelector<HTMLElement>( "[data-exercise-app]" );
	if( !app ) {
		throw new Error( "Der Bereich für Übungsfragen fehlt auf dieser Seite." );
	}
	if( questions.length === 0 ) {
		throw new Error( "Für dieses Fach sind noch keine Übungsfragen vorhanden." );
	}

	const topics = [ ...new Set( questions.map( question => question.topic ) ) ];
	const controls = document.createElement( "section" );
	controls.className = "exercise-controls";
	controls.setAttribute( "aria-label", "Auswahl der Übungsfragen" );

	const modeFieldset = document.createElement( "fieldset" );
	const modeLegend = document.createElement( "legend" );
	modeLegend.textContent = "Übungsform";
	modeFieldset.append( modeLegend );
	modeFieldset.append(
		createRadioLabel( "exercise-mode", "all", "Alle Fragen der gewählten Themen", true ),
		createRadioLabel( "exercise-mode", "simulation", "Klausur simulieren", false ),
	);

	const topicFieldset = document.createElement( "fieldset" );
	const topicLegend = document.createElement( "legend" );
	topicLegend.textContent = "Themen";
	topicFieldset.append( topicLegend );
	topics.forEach( ( topic, index ) => {
		const label = document.createElement( "label" );
		const checkbox = document.createElement( "input" );
		checkbox.type = "checkbox";
		checkbox.name = "exercise-topic";
		checkbox.value = topic;
		checkbox.id = `exercise-topic-${index}`;
		checkbox.checked = true;
		label.htmlFor = checkbox.id;
		label.append( checkbox, document.createTextNode( topic ) );
		topicFieldset.append( label );
	} );

	const startButton = document.createElement( "button" );
	startButton.className = "action-button";
	startButton.type = "button";
	startButton.textContent = "Fragen anzeigen";
	const status = document.createElement( "p" );
	status.setAttribute( "role", "status" );
	status.setAttribute( "aria-live", "polite" );
	const results = document.createElement( "div" );
	results.className = "exercise-list";
	results.setAttribute( "aria-live", "polite" );

	controls.append( modeFieldset, topicFieldset, startButton, status );
	app.replaceChildren( controls, results );

	startButton.addEventListener( "click", () => {
		const selectedTopics = new Set(
			[ ...topicFieldset.querySelectorAll<HTMLInputElement>(
				'input[name="exercise-topic"]:checked',
			) ].map( input => input.value ),
		);
		if( selectedTopics.size === 0 ) {
			status.textContent = "Bitte wähle mindestens ein Thema aus.";
			results.replaceChildren();
			return;
		}

		const selectedMode = modeFieldset.querySelector<HTMLInputElement>(
			'input[name="exercise-mode"]:checked',
		)?.value;
		const selectedQuestions = questions.filter( question =>
			selectedTopics.has( question.topic ),
		);
		const displayedQuestions = selectedMode === "simulation"
			? topics
				.filter( topic => selectedTopics.has( topic ) )
				.map( topic => {
					const topicQuestions = selectedQuestions.filter(
						question => question.topic === topic,
					);
					return topicQuestions[
						Math.floor( Math.random() * topicQuestions.length )
					];
				} )
			: selectedQuestions;

		status.textContent = `${displayedQuestions.length} Frage(n) ausgewählt.`;
		results.replaceChildren(
			...displayedQuestions.map( question => {
				const article = document.createElement( "article" );
				article.className = "exercise-question";
				const heading = document.createElement( "h2" );
				heading.textContent = question.topic;
				const prompt = document.createElement( "p" );
				prompt.className = "placeholder";
				prompt.textContent = question.question;
				article.append( heading, prompt );
				return article;
			} ),
		);
	} );
	startButton.click();
}

function createRadioLabel(
	name: string,
	value: string,
	text: string,
	checked: boolean,
): HTMLLabelElement {
	const label = document.createElement( "label" );
	const radio = document.createElement( "input" );
	radio.type = "radio";
	radio.name = name;
	radio.value = value;
	radio.checked = checked;
	label.append( radio, document.createTextNode( text ) );
	return label;
}
