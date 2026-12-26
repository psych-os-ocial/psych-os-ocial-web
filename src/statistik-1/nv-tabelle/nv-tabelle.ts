
import { addAccordionHandler } from "../../common/accordion";
import { numToFixedMax } from "../../common/util";

const reducedSNVTable = [
	{ z: 1.00, p: 0.8413 },
	{ z: 1.64, p: 0.9495 },
	{ z: 1.96, p: 0.9750 },
];

enum LookUpCase {
	smallerThanPositive = 1,
	greaterThanPositive = 2,
	smallerThanNegative = 3,
	greaterThanNegative = 4,
}

const solution = {
	smallerThan: false,
	zPositive: false,
	lookUpCase: LookUpCase.smallerThanPositive,
	zValue: NaN,
	zValueAbs: NaN,
	pValue: NaN,
};

const definitionLookUpCases  = document.querySelectorAll<HTMLLIElement>("#definitionLookUpCase>li")!;
const spanConversionTask     = document.querySelector<HTMLSpanElement>("#conversionTask")!;
const formConversion         = document.querySelector<HTMLFormElement>("#conversionForm")!;
const buttonConversionCheck  = document.querySelector<HTMLButtonElement>("#conversionCheck")!;
const buttonConversionNew    = document.querySelector<HTMLButtonElement>("#conversionNew")!;
const pConversionSolution    = document.querySelector<HTMLParagraphElement>("#conversionSolution")!;

const solutionHiddenGroups: SVGGElement[] = [
	document.querySelector<SVGGElement>( "#densityIntegral" )!,
	document.querySelector<SVGGElement>( "#distributionMarker" )!,
]
const solutionDensityClip: SVGRectElement = document.getElementById("densityClipArea")!.children[0] as any;
const solutionMarker = document.querySelector<SVGGElement>( "#distributionMarker>g" )!;
const solutionMarkerLegend = document.querySelector<SVGPathElement>( "#legendSolutionMarker" )!;

function newConversionTask(): void {
	// Hide display of previous solution.
	pConversionSolution.innerHTML = "";
	for( let i = 0; i < 4; i++ ) {
		definitionLookUpCases[ i ].classList.remove( "highlight" );
	}
	solutionHiddenGroups.forEach( ( svgGElement ) => {
		svgGElement.classList.add( "hiddenDisplay" );
	} );

	// Randomly chose a new task. Save in `solution` for later.
	solution.smallerThan = Math.random() < 0.5;
	solution.zPositive = Math.random() < 0.5;
	const tableElement = reducedSNVTable[ Math.floor( Math.random() * reducedSNVTable.length ) ];
	solution.zValueAbs = tableElement.z;
	solution.zValue = tableElement.z * ( solution.zPositive ? +1 : -1 );
	if( solution.zPositive ) {
		if( solution.smallerThan ) {
			solution.lookUpCase = LookUpCase.smallerThanPositive;
			solution.pValue = tableElement.p;
		} else {
			solution.lookUpCase = LookUpCase.greaterThanPositive;
			solution.pValue = 1 - tableElement.p;
		}
	} else {
		if( solution.smallerThan ) {
			solution.lookUpCase = LookUpCase.smallerThanNegative;
			solution.pValue = 1 - tableElement.p;
		} else {
			solution.lookUpCase = LookUpCase.greaterThanNegative;
			solution.pValue = tableElement.p;
		}
	}

	// Display the task.
	spanConversionTask.innerHTML = ( solution.smallerThan ? "&le;" : "&ge;" )
		+ "&nbsp;" + ( solution.zPositive ? "+" : "-" ) + solution.zValueAbs.toFixed( 2 );
}

formConversion.onchange = ( _event: Event ) => {
	buttonConversionCheck.removeAttribute( "disabled" );
	buttonConversionNew.setAttribute( "disabled", "true" );
}

/** Validate the user's answer. */
formConversion.onsubmit = ( event: SubmitEvent ) => {
	// Sanitize input
	const answer = +formConversion[ "conversionAnswer" ].value;
	if( answer === 0 ) {
		pConversionSolution.innerHTML = "Bitte eine Antwort auswählen.";
		event.preventDefault();
		return;
	}

	// Print solution as text.
	const answerIsCorrect = Math.abs( answer - solution.pValue ) < 0.001;
	let ans: string;
	if( answerIsCorrect ) {
		ans = "Richtig!";
	} else {
		ans = "Falsch.";
	}
	const lookUpCaseRoman = [ "I", "II", "III", "IV" ][ solution.lookUpCase - 1 ];
	ans += "<br />Der gesuchte Fall war " + lookUpCaseRoman + "."
		+ "<br />Die gesuchte Wahrscheinlichkeit war p = " + solution.pValue.toFixed( 4 ) + "."
		+ "<br />Das Ergebnis ist in der Grafik oben visualisiert.";
	pConversionSolution.innerHTML = ans;

	// Update buttons.
	if( answerIsCorrect ) {
		buttonConversionCheck.setAttribute( "disabled", "true" );
	}
	buttonConversionNew.removeAttribute( "disabled" );

	// Display solution by highlighting case I-IV.
	definitionLookUpCases[ solution.lookUpCase - 1 ].classList.add( "highlight" );

	// Display solution in graphs.
	// Change clipping
	const zValueSvg = numToFixedMax( 10 + 2 * solution.zValue, 4 );
	if( solution.smallerThan ) {
		solutionDensityClip.setAttribute( "x", "0" );
		solutionDensityClip.setAttribute( "width", zValueSvg );
	} else {
		solutionDensityClip.setAttribute( "x", zValueSvg );
		solutionDensityClip.setAttribute( "width", "16" );
	}
	// Add marker
	/** Transform to path definition svg coordinates.
	 * If lineToY is a number, a line will be added to that y-coordinate. */
	function getMarkerString( x: number, y: number, lineToY?: number ) {
		x *= 2; y *= 4;
		let ans: string;
		if( lineToY !== 1 ) {
			// Normal X marker.
			ans = ( ''
				+ 'M '  + numToFixedMax( 10 - 0.25 + x, 4 )
				+ ','   + numToFixedMax(  5 - 0.25 - y, 4 )
				+ ' L ' + numToFixedMax( 10 + 0.25 + x, 4 )
				+ ','   + numToFixedMax(  5 + 0.25 - y, 4 )
				+ ' M ' + numToFixedMax( 10 - 0.25 + x, 4 )
				+ ','   + numToFixedMax(  5 + 0.25 - y, 4 )
				+ ' L ' + numToFixedMax( 10 + 0.25 + x, 4 )
				+ ','   + numToFixedMax(  5 - 0.25 - y, 4 )
			);
		} else {
			// A marker would be confusing, only draw the range like an 'I'.
			ans = ( ''
				+ 'M '  + numToFixedMax( 10 - 0.3 + x, 4 )
				+ ','   + numToFixedMax(  5 - y, 4 )
				+ ' H ' + numToFixedMax( 10 + 0.3 + x, 4 )
				+ ' M ' + numToFixedMax( 10 - 0.3 + x, 4 )
				+ ',1'
				+ ' H ' + numToFixedMax( 10 + 0.3 + x, 4 )
			);
		}
		if( lineToY === undefined ) {
			return ans;
		}
		ans += ' M ' + numToFixedMax( 10 + x, 4 ) + ',' + numToFixedMax( 5 - y, 4 )
			+ ' V ' + numToFixedMax( 5 - lineToY * 4, 4 );
		return ans;
	}
	let tmpMarker = "";
	switch( solution.lookUpCase ) {
		case LookUpCase.smallerThanPositive: {
			tmpMarker = '<path class="line" style="stroke:#FB0"'
				+ 'd="' + getMarkerString( solution.zValue - 0.02, solution.pValue, 0 ) + '" />'
				+ '<path class="line" style="stroke:#28A"'
				+ 'd="' + getMarkerString( solution.zValue + 0.02, solution.pValue, 0 ) + '" />';
			break;
		}
		case LookUpCase.greaterThanPositive: {
			tmpMarker = '<path class="line" style="stroke:#FB0"'
				+ 'd="' + getMarkerString( solution.zValue, 1 - solution.pValue, 1 ) + '" />'
				+ '<path class="line" style="stroke:#28A"'
				+ 'd="' + getMarkerString( solution.zValue, 1 - solution.pValue, 0 ) + '" />';
			break;
		}
		case LookUpCase.smallerThanNegative: {
			tmpMarker = '<path class="line" style="stroke:#FB0"'
				+ 'd="' + getMarkerString( solution.zValue, solution.pValue, 0 ) + '" />'
				+ '<path class="line" style="stroke:#28A"'
				+ 'd="' + getMarkerString( solution.zValueAbs, 1 - solution.pValue, 0 ) + '" />';
			break;
		}
		case LookUpCase.greaterThanNegative: {
			tmpMarker = '<path class="line" style="stroke:#FB0"'
				+ 'd="' + getMarkerString( solution.zValue, 1 - solution.pValue, 1 ) + '" />'
				+ '<path class="line" style="stroke:#28A"'
				+ 'd="' + getMarkerString( solution.zValueAbs, solution.pValue, 0 ) + '" />';
			break;
		}
	}
	if( solution.lookUpCase === LookUpCase.smallerThanPositive
		|| solution.lookUpCase === LookUpCase.smallerThanNegative
	) {
		// Normal X marker.
		solutionMarkerLegend.setAttribute( "d", "M 14.5,2.2 l 0.5,0.5 M 14.5,2.7 l 0.5,-0.5" );
	} else {
		// A marker would be confusing, only draw the range like an 'I'.
		solutionMarkerLegend.setAttribute( "d", "M 14.45,2.2 H 15.05 M 14.45,2.7 H 15.05 M 14.75,2.2 V 2.7" );
	}

	solutionMarker.innerHTML = tmpMarker;
	// Toggle visibility
	solutionHiddenGroups.forEach( ( svgGElement ) => {
		svgGElement.classList.remove( "hiddenDisplay" );
	} );

	// Prevent form submit.
	event.preventDefault();
}

buttonConversionNew.onclick = newConversionTask;
newConversionTask();
addAccordionHandler();
