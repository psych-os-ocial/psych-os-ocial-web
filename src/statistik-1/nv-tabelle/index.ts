
import { addAccordionHandler } from "../../common/accordion";

const reducedSNVTable = [
	{ z: 1.00, p: 0.8413 },
	{ z: 1.64, p: 0.9495 },
	{ z: 1.96, p: 0.9750 },
];

/** Solution variables */
let lookUpCase: number, pValue: number;

const definitionLookUpCases = document.querySelectorAll<HTMLLIElement>("#definitionLookUpCase>li")!;
const spanConversionTask = document.querySelector<HTMLSpanElement>("#conversionTask")!;
const formConversion = document.querySelector<HTMLFormElement>("#conversionForm")!;
const buttonConversionCheck = document.querySelector<HTMLButtonElement>("#conversionCheck")!;
const buttonConversionNew = document.querySelector<HTMLButtonElement>("#conversionNew")!;
const pConversionSolution = document.querySelector<HTMLParagraphElement>("#conversionSolution")!;

function newConversionTask(): void {
	pConversionSolution.innerHTML = "";
	for( let i = 0; i < 4; i++ ) {
		definitionLookUpCases[ i ].classList.remove( "highlight" );
	}

	const smallerThan = Math.random() < 0.5;
	const zPositive = Math.random() < 0.5;
	const tableElement = reducedSNVTable[ Math.floor( Math.random() * reducedSNVTable.length ) ];
	const zValue = tableElement.z;
	if( smallerThan ) {
		if( zPositive ) {
			lookUpCase = 1;
			pValue = tableElement.p;
		} else {
			lookUpCase = 3;
			pValue = 1 - tableElement.p;
		}
	} else {
		if( zPositive ) {
			lookUpCase = 2;
			pValue = 1 - tableElement.p;
		} else {
			lookUpCase = 4;
			pValue = tableElement.p;
		}
	}

	spanConversionTask.innerHTML = ( smallerThan ? "&le;" : "&ge;" )
		+ "&nbsp;" + ( zPositive ? "+" : "-" ) + zValue.toFixed( 2 );
}

formConversion.onchange = ( _event: Event ) => {
	buttonConversionCheck.removeAttribute( "disabled" );
	buttonConversionNew.setAttribute( "disabled", "true" );
}

formConversion.onsubmit = ( event: SubmitEvent ) => {
	const answer = +formConversion[ "conversionAnswer" ].value;
	if( answer === 0 ) {
		pConversionSolution.innerHTML = "Bitte eine Antwort auswählen.";
		event.preventDefault();
		return;
	}

	definitionLookUpCases[ lookUpCase - 1 ].classList.add( "highlight" );

	const answerIsCorrect = Math.abs( answer - pValue ) < 0.001;
	let ans: string;
	if( answerIsCorrect ) {
		ans = "Richtig!";
	} else {
		ans = "Falsch.";
	}
	const lookUpCaseRoman = [ "I", "II", "III", "IV" ][ lookUpCase - 1 ];
	ans += "<br />Der gesuchte Fall war " + lookUpCaseRoman + "."
		+ "<br />Die gesuchte Wahrscheinlichkeit war p = " + pValue.toFixed( 4 ) + ".";
	pConversionSolution.innerHTML = ans;

	if( answerIsCorrect ) {
		buttonConversionCheck.setAttribute( "disabled", "true" );
	}
	buttonConversionNew.removeAttribute( "disabled" );
	event.preventDefault();
}

buttonConversionNew.onclick = newConversionTask;
newConversionTask();
addAccordionHandler();
