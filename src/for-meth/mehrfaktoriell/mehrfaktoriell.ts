
import { addAccordionHandler } from "../../common/accordion";

/** Zellenmittelwerte. Spalten: Faktorstufen A; Zeilen: Faktorstufen B.
 * yPos of the marker (scaled to svg coordinates). */
const zellenMW = [
	[ 1, 3, 4 ],
	[ 2, 4, 5 ],
	[ 3, 6, 7 ],
];
/** Current xPos of the Markers. Depends on currentAbscissa.
 * Changes during animation. Scaled in svg units. */
const xPosMarker = [
	[ 3, 6.5, 10 ],
	[ 3, 6.5, 10 ],
	[ 3, 6.5, 10 ],
];
/** Anzahl Stufen des Faktors A bzw. B. */
const faktorstufen = [ 3, 3 ];

/** Wich factor is displayed on the abscissa. 0: A, 1: B. */
let currentAbscissa = 0;

/** Number of profile lines and markers.
 * Updated by updatedLineAndStepData. */
let numberOfLines = 3, numberOfSteps = 3;
/** xPos der Marker für zweistufige bzw. dreistufige Abszisse.
 * Updated by updatedLineAndStepData.
 * Target value of animation. */
const xPositions = [ 3, 6.5, 10 ];

const svgProfileLines    = document.getElementById( "profileLines" )!;
const svgProfileMarkers  = document.getElementById( "profileMarkers" )!;
const svgXLabel          = document.querySelector<SVGGElement>( "g.xLabel" )!;
const svgLegend          = document.querySelector<SVGGElement>( "g.legend" )!;
const inputMWs           = document.querySelectorAll( '#MW input[type="number"]' )! as NodeListOf<HTMLInputElement>;
const divAnalyses        = document.querySelectorAll( "#analysis .card>:nth-child(2)" )!;
if( !svgProfileLines || !svgProfileMarkers || !svgXLabel || !svgLegend || !inputMWs || !divAnalyses ) {
	throw new Error( "Could not find all required elements." );
}

interface interactionDetails {
	svg: HTMLElement & SVGElement;
	legendA3: SVGElement;
	legendB3: SVGElement;
	means: SVGGElement;
	diffArrows: SVGGElement;
	diffValues: SVGGElement;
	analysis: SVGGElement;
	braces: SVGElement[];
	textAnalysis: SVGTextElement[];
};
const out = {
	haupteffektA: document.querySelector<HTMLParagraphElement>( "#analysis #haupteffektA" )!,
	haupteffektB: document.querySelector<HTMLParagraphElement>( "#analysis #haupteffektB" )!,
	interactionShort: document.querySelector<HTMLParagraphElement>( "#analysis #interactionShort" )!,
	interactionLong: document.querySelector<HTMLParagraphElement>( "#analysis #interactionLong" )!,
	interactionDetails: [ {}, {} ] as interactionDetails[],
};
out.interactionDetails[ 0 ].svg = document.querySelector<HTMLElement & SVGElement>( "#analysis #diffAnalysisA" )!;
out.interactionDetails[ 1 ].svg = document.querySelector<HTMLElement & SVGElement>( "#analysis #diffAnalysisB" )!;
out.interactionDetails.forEach( ( details ) => {
	details.legendA3 = details.svg.querySelector<SVGElement>( ".legendA .A3" )!;
	details.legendB3 = details.svg.querySelector<SVGElement>( ".legendB .B3" )!;
	details.means = details.svg.querySelector<SVGGElement>( 'g.means' )!;
	details.diffArrows = details.svg.querySelector<SVGGElement>( 'g.diffArrows' )!;
	details.diffValues = details.svg.querySelector<SVGGElement>( 'g.diffValues' )!;
	details.analysis = details.svg.querySelector<SVGGElement>( "g.analysis" )!;
	details.braces = Array.from( details.analysis.querySelectorAll( 'g.braces *' )! as NodeListOf<SVGElement> );
	details.textAnalysis = Array.from( details.analysis.querySelectorAll( 'text' )! as NodeListOf<SVGTextElement> );
} );

const profileDashArrays = [ "none", "0.3, 0.3", "0.1, 0.2" ];

/** Call this if either `faktorstufen` or `currentAbscissa` has changed. */
function updatedLineAndStepData() {
	numberOfLines = faktorstufen[ 1 - currentAbscissa ];
	numberOfSteps = faktorstufen[ currentAbscissa ];
	if( numberOfSteps === 2 ) {
		xPositions[ 1 ] = 10;
		if( xPositions.length > 2 ) { xPositions.pop() };
	} else {
		xPositions[ 1 ] = 6.5;
		xPositions[ 2 ] = 10; // This also pushes if previously popped.
	}
}

function calcXPosMarker( animationProgress: number ) {
	if( currentAbscissa == 0 ) {
		// Changing the abscissa is the same as reversing the animation.
		animationProgress = 1 - animationProgress;
	}
	const numberOfOldSteps = numberOfLines;
	if( faktorstufen[ 0 ] === 2 && faktorstufen[ 1 ] === 2 ) {
		xPosMarker[0][0] =                 3;
		xPosMarker[0][1] =  10 - (  10 -   3 ) * animationProgress;
		xPosMarker[1][0] =   3 - (   3 -  10 ) * animationProgress;
		xPosMarker[1][1] =                10;
	} else if( faktorstufen[ 0 ] === 3 && faktorstufen[ 1 ] === 2 ) {
		xPosMarker[0][0] =                 3;
		xPosMarker[0][1] = 6.5 - ( 6.5 -   3 ) * animationProgress;
		xPosMarker[0][2] =  10 - (  10 -   3 ) * animationProgress;
		xPosMarker[1][0] =   3 - (   3 -  10 ) * animationProgress;
		xPosMarker[1][1] = 6.5 - ( 6.5 -  10 ) * animationProgress;
		xPosMarker[1][2] =                10;
	} else if( faktorstufen[ 0 ] === 2 && faktorstufen[ 1 ] === 3 ) {
		xPosMarker[0][0] =                 3;
		xPosMarker[0][1] =  10 - (  10 -   3 ) * animationProgress;
		xPosMarker[1][0] =   3 - (   3 - 6.5 ) * animationProgress;
		xPosMarker[1][1] =  10 - (  10 - 6.5 ) * animationProgress;
		xPosMarker[2][0] =   3 - (   3 -  10 ) * animationProgress;
		xPosMarker[2][1] =  10 - (  10 -  10 ) * animationProgress;
	} else {
		xPosMarker[0][0] =                 3;
		xPosMarker[0][1] = 6.5 - ( 6.5 -   3 ) * animationProgress;
		xPosMarker[0][2] =  10 - (  10 -   3 ) * animationProgress;
		xPosMarker[1][0] =   3 - (   3 - 6.5 ) * animationProgress;
		xPosMarker[1][1] =               6.5;
		xPosMarker[1][2] =  10 - (  10 - 6.5 ) * animationProgress;
		xPosMarker[2][0] =   3 - (   3 -  10 ) * animationProgress;
		xPosMarker[2][1] = 6.5 - ( 6.5 -  10 ) * animationProgress;
		xPosMarker[2][2] =                10;
	}
}

function drawLines() {
	let ans = "";
	for( let iLine = 0; iLine < numberOfLines; iLine++ ) {
		ans += '<path d="M ';
		for( let iStep = 0; iStep < numberOfSteps; iStep++ ) {
			if( iStep > 0 ) { ans += ' '; }
			const stufeA = ( currentAbscissa == 0 ) ? iStep : iLine;
			const stufeB = ( currentAbscissa == 0 ) ? iLine : iStep;
			const xPos = xPosMarker[ stufeB ][ stufeA ];
			const yPos = 8 - zellenMW[ stufeB ][ stufeA ];
			ans += `${ xPos },${ yPos }`;
			if( iStep == 0 ) { ans += ' L'; }
		}
		ans += ( `" stroke-dasharray="${ profileDashArrays[ iLine ] }"`
			+ ' />' );
	}
	svgProfileLines.innerHTML = ans;
}

function drawMarker( xPos: number, yPos: number, stufeA: number, stufeB: number ) {
	let ans = "";
	switch( stufeA ) {
		default:
		case 0: {
			ans = ( '<rect'
				+ ` x="${ xPos - 0.2 }" y="${ yPos - 0.2 }"`
				+ ' width="0.4" height="0.4"'
			);
			break;
		}
		case 1: {
			ans = ( '<circle'
				+ ` cx="${ xPos }" cy="${ yPos }"`
				+ ' r="0.22"'
			);
			break;
		}
		case 2: {
			ans = ( '<path'
				+ ` d="M ${ xPos + 0.3 },${ yPos }`
				+ ` l -0.3,-0.3 -0.3,0.3 0.3,0.3 z"`
			);
			break;
		}
	}
	ans += ( ` class="fill${ stufeB + 1 }"`
		+ ' />' );
	return ans;
}

function drawMarkers() {
	let ans = "";
	for( let ia = 0; ia < faktorstufen[ 0 ]; ia++ ) {
		for( let ib = 0; ib < faktorstufen[ 1 ]; ib++ ) {
			const xPos = xPosMarker[ ib ][ ia ];
			const yPos = 8 - zellenMW[ ib ][ ia ];
			ans += drawMarker( xPos, 8 - zellenMW[ ib ][ ia ], ia, ib );
		}
	}
	svgProfileMarkers.innerHTML = ans;
}

function drawXLabel() {
	let ans = "";
	for( let iLabel = 0; iLabel < faktorstufen[ currentAbscissa ]; iLabel++ ) {
		ans += ( `<text x="${ xPositions[ iLabel ] }" y="8.9">`
			+ ( ( currentAbscissa === 0 ) ? "a" : "b" )
			+ '<tspan class="svgSub">' + ( iLabel + 1 ) + '</tspan>'
			+ '</text>'
		);
	}
	svgXLabel.innerHTML = ans;
}

function drawLegend() {
	const lastMW = ( ( currentAbscissa === 0 )
		? zellenMW.map( row => row[ faktorstufen[ 0 ] - 1 ] ).slice( 0, faktorstufen[ 1 ] )
		: zellenMW[ faktorstufen[ 1 ] - 1 ].slice( 0, faktorstufen[ 0 ] )
	);
	const legendItems = ( lastMW
		.map( ( mw, index ) => ({ mw, index }) )
		.sort( ( x, y ) => { return y.mw - x.mw } ) // sort descending
	);

	let ans = ""
	for( let iLabel = 0; iLabel < legendItems.length; iLabel++ ) {
		ans += ( '<path class="line"'
			+ ` d="M 12,${ 1.5 + 1.5 * iLabel } H 13"`
			+ ` stroke-dasharray="${ profileDashArrays[ legendItems[ iLabel ].index ] }" />`
		);
		ans += ( `<text x="13.2" y="${ 1.7 + 1.5 * iLabel }">`
			+ ( ( currentAbscissa !== 0 ) ? "a" : "b" )
			+ '<tspan style="baseline-shift: sub;">' + ( legendItems[ iLabel ].index + 1 ) + '</tspan>'
			+ '</text>'
		);
	}
	svgLegend.innerHTML = ans;
}

function writeAnalysis() {

	function mathmlSub( variable: string, index: number|string ) {
		return '<math xmlns="http://w3.org"><msub><mi>'
			+ variable + '</mi><mn>'
			+ index + '</mn></msub></math>';
	}
	function mathmlMeanSub( variable: string, index: number|string ) {
		return '<math xmlns="http://w3.org"><mover accent="true"><msub><mi>'
			+ variable + '</mi><mn>'
			+ index + '</mn></msub><mo>&#x00AF;</mo></mover></math>';
	}
	function mathmlMeanAB( indexA: number|string, indexB: number|string ) {
		return '<math xmlns="http://w3.org"><mover><mi>x</mi><mo>&#x00AF;</mo></mover><mo>{</mo><msub><mi>a</mi><mn>'
			+ indexA + "</mn></msub><mo>,</mo><msub><mi>b</mi><mn>"
			+ indexB + "</mn></msub><mo>}</mo></math>";
	}
	const randmittelwerte: number[][] = [[],[]];
	for( let ia = 0; ia < faktorstufen[ 0 ]; ia++ ) {
		let tmp = 0;
		for( let ib = 0; ib < faktorstufen[ 1 ]; ib++ ) {
			tmp += zellenMW[ ib ][ ia ];
		}
		randmittelwerte[ 0 ][ ia ] = tmp / faktorstufen[ 1 ];
	}
	for( let ib = 0; ib < faktorstufen[ 1 ]; ib++ ) {
		let tmp = 0;
		for( let ia = 0; ia < faktorstufen[ 0 ]; ia++ ) {
			tmp += zellenMW[ ib ][ ia ];
		}
		randmittelwerte[ 1 ][ ib ] = tmp / faktorstufen[ 0 ];
	}

	// Haupteffekt in Faktor A/B
	function writeAnalysisHaupteffekt( variable: string, randmittelwerte: number[], faktorstufen: number, nMean: number ) {
		const randmittelwerteFixed = randmittelwerte.map( x => {
			return ( ( ( x * 100 === (( x * 100 ) >> 0 ) ) ? "= " : "&asymp; " )
				+ x.toFixed( 2 ) );
		} );
		let ans = ( "Die " + ( variable === "a" ? "Spalten" : "Zeilen" ) + "mittelwerte betragen "
			+ mathmlMeanSub( variable, "1" )
			+ ` = ( ${zellenMW[0][0]} + ${zellenMW[1][0]}`
			+ ( ( nMean === 3 ) ? ` + ${zellenMW[2][0]}` : "" )
			+ ` ) / ${nMean} `
			+ randmittelwerteFixed[ 0 ]
			+ ( ( faktorstufen === 3 ) ? " ," : " und" )
			+ " " + mathmlMeanSub( variable, "2" )
			+ randmittelwerteFixed[ 1 ]
		);
		if( faktorstufen === 3 ) {
			ans += " und " + mathmlMeanSub( variable, "3" )
				+ randmittelwerteFixed[ 2 ];
		}
		ans += " .<br />"
		if( randmittelwerteFixed[ 0 ] === randmittelwerteFixed[ 1 ]
			&& ( ( faktorstufen === 2 ) || ( randmittelwerteFixed[ 0 ] === randmittelwerteFixed[ 2 ] ) )
		) {
			ans += "Die Mittelwerte sind gleich, also liegt <em>kein</em> Haupteffekt in Faktor " + variable.toUpperCase() + " vor.";
			ans = "<strong>Nein</strong>, liegt nicht vor.<br />" + ans;
		} else {
			ans += "Die Mittelwerte sind unterschiedlich, also liegt ein Haupteffekt in Faktor " + variable.toUpperCase() + " vor.";
			ans = "<strong>Ja</strong>, liegt vor.<br />" + ans;
		}
		return ans;
	}
	out.haupteffektA.innerHTML = writeAnalysisHaupteffekt(
		"a", randmittelwerte[ 0 ], faktorstufen[ 0 ], faktorstufen[ 1 ] );
	out.haupteffektB.innerHTML = writeAnalysisHaupteffekt(
		"b", randmittelwerte[ 1 ], faktorstufen[ 1 ], faktorstufen[ 0 ] );

	// Interaktion

	// Update table
	if( faktorstufen[ 0 ] === 3 ) {
		out.interactionDetails[ 0 ].legendA3.removeAttribute( "visibility" );
		out.interactionDetails[ 1 ].legendA3.removeAttribute( "visibility" );
		// Show bottom braces - HACK: undo hiding of [0] instead of [1]
		out.interactionDetails[ 0 ].braces[ 0 ].removeAttribute( "visibility" );
		out.interactionDetails[ 0 ].textAnalysis[ 0 ].removeAttribute( "visibility" );
		// Move right braces right
		out.interactionDetails[ 1 ].analysis.removeAttribute( "transform" );
	} else {
		out.interactionDetails[ 0 ].legendA3.setAttribute( "visibility", "hidden" );
		out.interactionDetails[ 1 ].legendA3.setAttribute( "visibility", "hidden" );
		// Hide bottom braces - HACK: hide [0] instead of [1]
		out.interactionDetails[ 0 ].braces[ 0 ].setAttribute( "visibility", "hidden" );
		out.interactionDetails[ 0 ].textAnalysis[ 0 ].setAttribute( "visibility", "hidden" );
		// Move right braces left
		out.interactionDetails[ 1 ].analysis.setAttribute( "transform", "translate(-3)" );
	}
	if( faktorstufen[ 1 ] === 3 ) {
		out.interactionDetails[ 0 ].legendB3.removeAttribute( "visibility" );
		out.interactionDetails[ 1 ].legendB3.removeAttribute( "visibility" );
		// Move bottom braces down
		if( faktorstufen[ 0 ] === 3 ) {
			out.interactionDetails[ 0 ].analysis.removeAttribute( "transform" );
		} else {
			// HACK: move left to use [1] instead of [0]
			out.interactionDetails[ 0 ].analysis.setAttribute( "transform", "translate(-3)" );
		}
		// Show right braces
		out.interactionDetails[ 1 ].braces[ 1 ].removeAttribute( "visibility" );
		out.interactionDetails[ 1 ].textAnalysis[ 1 ].removeAttribute( "visibility" );
	} else {
		out.interactionDetails[ 0 ].legendB3.setAttribute( "visibility", "hidden" );
		out.interactionDetails[ 1 ].legendB3.setAttribute( "visibility", "hidden" );
		// Move bottom braces up
		if( faktorstufen[ 0 ] === 3 ) {
			out.interactionDetails[ 0 ].analysis.setAttribute( "transform", "translate(0,-3)" );
		} else {
			// HACK: move left to use [1] instead of [0]
			out.interactionDetails[ 0 ].analysis.setAttribute( "transform", "translate(-3,-3)" );
		}
		// Hide right braces
		out.interactionDetails[ 1 ].braces[ 1 ].setAttribute( "visibility", "hidden" );
		out.interactionDetails[ 1 ].textAnalysis[ 1 ].setAttribute( "visibility", "hidden" );
	}
	if( ( faktorstufen[ 0 ] === 3 ) && ( faktorstufen[ 1 ] === 3 ) ) {
		out.interactionDetails[ 0 ].svg.setAttribute( "viewBox", "0 0 17 15" );
		out.interactionDetails[ 0 ].svg.setAttribute( "style", "width:17em" );
		out.interactionDetails[ 1 ].svg.setAttribute( "viewBox", "0 0 20.5 11" );
		out.interactionDetails[ 1 ].svg.setAttribute( "style", "width:20.5em" );
	} else if( ( faktorstufen[ 0 ] === 3 ) && ( faktorstufen[ 1 ] === 2 ) ) {
		out.interactionDetails[ 0 ].svg.setAttribute( "viewBox", "0 0 17 13.5" );
		out.interactionDetails[ 0 ].svg.setAttribute( "style", "width:17em" );
		out.interactionDetails[ 1 ].svg.setAttribute( "viewBox", "0 0 20.5 9" );
		out.interactionDetails[ 1 ].svg.setAttribute( "style", "width:20.5em" );
	} else if( ( faktorstufen[ 0 ] === 2 ) && ( faktorstufen[ 1 ] === 3 ) ) {
		out.interactionDetails[ 0 ].svg.setAttribute( "viewBox", "0 0 14 15" );
		out.interactionDetails[ 0 ].svg.setAttribute( "style", "width:14em" );
		out.interactionDetails[ 1 ].svg.setAttribute( "viewBox", "0 0 17.5 11" );
		out.interactionDetails[ 1 ].svg.setAttribute( "style", "width:17.5em" );
	} else { // 2x2
		out.interactionDetails[ 0 ].svg.setAttribute( "viewBox", "0 0 14 13.5" );
		out.interactionDetails[ 0 ].svg.setAttribute( "style", "width:14em" );
		out.interactionDetails[ 1 ].svg.setAttribute( "viewBox", "0 0 17.5 9" );
		out.interactionDetails[ 1 ].svg.setAttribute( "style", "width:17.5em" );
	}
	const differencesA: number[][] = [ [], [], [] ], differencesB: number[][] = [ [], [], [] ];
	let tmpMeans = "";
	let diffArrowsA = "", diffArrowsB = "";
	let diffValuesA = "", diffValuesB = "";
	for( let ia = 0; ia < faktorstufen[ 0 ]; ia++ ) {
		for( let ib = 0; ib < faktorstufen[ 1 ]; ib++ ) {
			tmpMeans += `<text x="${ 4 + 3 * ia }" y="${ 4.5 + 3 * ib }">${ zellenMW[ ib ][ ia ] }</text>`;
			if( ia > 0 ) {
				const diffA = zellenMW[ ib ][ ia ] - zellenMW[ ib ][ ia-1 ];
				differencesA[ ib ][ ia ] = diffA;
				diffArrowsA += `<use x="${ 3 * ia }" y="${ 3 * ib }" href="#diffArrowA" />`;
				diffValuesA += `<text x="${ 2.5 + 3 * ia }" y="${ 3 + 3 * ib }">${ ( diffA > 0 ? "+" : "" ) + diffA }</text>`;
			}
			if( ib > 0 ) {
				const diffB = zellenMW[ ib ][ ia ] - zellenMW[ ib-1 ][ ia ];
				differencesB[ ib ][ ia ] = diffB;
				diffArrowsB += `<use x="${ 3 * ia }" y="${ 3 * ib }" href="#diffArrowB" />`;
				diffValuesB += `<text x="${ 3 + 3 * ia }" y="${ 2.5 + 3 * ib }">${ ( diffB > 0 ? "+" : "" ) + diffB }</text>`;
			}
		}
	}
	out.interactionDetails[ 0 ].means.innerHTML = tmpMeans;
	out.interactionDetails[ 1 ].means.innerHTML = tmpMeans;
	out.interactionDetails[ 0 ].diffArrows.innerHTML = diffArrowsA;
	out.interactionDetails[ 1 ].diffArrows.innerHTML = diffArrowsB;
	out.interactionDetails[ 0 ].diffValues.innerHTML = diffValuesA;
	out.interactionDetails[ 1 ].diffValues.innerHTML = diffValuesB;

	// Detect Interaktion
	let interaktion = false;
	// Detect Interaktion via diff of A
	for( let ia = 1; ia < faktorstufen[ 0 ]; ia++ ) {
		// HACK: may be moved to the left. if so, use [1] instead of [0]
		const hackA = ( faktorstufen[ 0 ] === 2 ) ? ( 1 ) : ( ia - 1 );
		if(
			differencesA[ 0 ][ ia ] !== differencesA[ 1 ][ ia ]
			|| ( ( faktorstufen[ 1 ] === 3 ) && ( differencesA[ 0 ][ ia ] !== differencesA[ 2 ][ ia ] ) )
		) {
			interaktion = true;
			out.interactionDetails[ 0 ].textAnalysis[ hackA ].innerHTML = "Interferenz";
		} else {
			out.interactionDetails[ 0 ].textAnalysis[ hackA ].innerHTML = "gleich";
		}
	}
	// Detect Interaktion via diff of B
	for( let ib = 1; ib < faktorstufen[ 1 ]; ib++ ) {
		if(
			differencesB[ ib ][ 0 ] !== differencesB[ ib ][ 1 ]
			|| ( ( faktorstufen[ 0 ] === 3 ) && ( differencesB[ ib ][ 0 ] !== differencesB[ ib ][ 2 ] ) )
		) {
			// interaktion = true would be redundant.
			out.interactionDetails[ 1 ].textAnalysis[ ib - 1 ].innerHTML = "Interferenz";
		} else {
			out.interactionDetails[ 1 ].textAnalysis[ ib - 1 ].innerHTML = "gleich";
		}
	}
	if( interaktion ) {
		out.interactionShort.innerHTML = "<strong>Ja</strong>, liegt vor.";
		out.interactionLong.innerHTML = "<strong>⇒</strong> Die Differenzen der Mittelwerte zweier Faktorstufen von A sind unterscheiden sich je nach Faktorstufe von B. ⇔ Es liegt Interaktion vor.";
	} else {
		out.interactionShort.innerHTML = "<strong>Nein</strong>, liegt nicht vor.";
		out.interactionLong.innerHTML = "<strong>⇒</strong> Die Differenzen der Mittelwerte zweier Faktorstufen von A sind jeweils gleich für alle Faktorstufen von B. ⇔ Es liegt keine Interaktion vor.";
	}

	// Ordinalität
	if( interaktion === false ) {
		divAnalyses[ 3 ].innerHTML = "Keine.";
		return;
	}
	let tmp = "";
	const interaktionLinie = [ false, false ];
	function writeTestOrdinal( line: number, indexLine0: number, indexLine1: number ) {
		const labelLine = ( line === 0 ) ? "a" : "b";
		const labelMw   = ( line === 0 ) ? "b" : "a";
		const mw0 = ( ( labelLine == "a" )
			? zellenMW.map( arr => { return arr[ indexLine0 ]; } )
			: zellenMW[ indexLine0 ].map( x => { return x; } ) // copy so we may pop() later.
		);
		const mw1 = ( ( labelLine == "a" )
			? zellenMW.map( arr => { return arr[ indexLine1 ]; } )
			: zellenMW[ indexLine1 ].map( x => { return x; } ) // copy so we may pop() later.
		);
		if( faktorstufen[ line ] === 2 ) { mw0.pop(); mw1.pop(); }

		let ans = ( "<p>Test, ob sich " + mathmlSub( labelLine, indexLine0 )
			+ " und " + mathmlSub( labelLine, indexLine1 ) + " schneiden:"
			+ "<br />" );
		const nMw = mw0.length;
		let somethingIsGreater = false;
		let somethingIsSmaller = false;
		let somethingIsEqual = false;
		for( let iMw = 0; iMw < nMw; iMw++ ) {
			const thisIsGreater = mw0[ iMw ] - mw1[ iMw ] > +0.01; // Note: We only accept integer inputs, hence the high epsilon.
			const thisIsSmaller = mw0[ iMw ] - mw1[ iMw ] < -0.01;
			const thisIsEqual   = Math.abs( mw1[ iMw ] - mw0[ iMw ] ) < 1e-9;
			ans += ( ""
				+ mathmlMeanAB( iMw + 1, indexLine0 ) + " = " + mw0[ iMw ]
				+ " <strong>" + ( thisIsGreater ? ">" : ( thisIsSmaller ? "<" : ( thisIsEqual ? "=" : "≈" ) ) ) + "</strong> "
				+ mathmlMeanAB( iMw + 1, indexLine1 ) + " = " + mw1[ iMw ]
			);
			if( thisIsGreater ) { somethingIsGreater = true; }
			if( thisIsSmaller ) { somethingIsSmaller = true; }
			if( !thisIsGreater && !thisIsSmaller ) { somethingIsEqual = true; }
			if( iMw < nMw - 2 ) { ans += " , " }
			else if( iMw < nMw - 1 ) { ans += " und " }
		}
		ans += "<br />";
		if( !somethingIsGreater && !somethingIsSmaller ) {
			ans += "<strong>⇒</strong> Die Linien sind gleich, also nicht Bestandteil der Analyse."
		} else if( somethingIsGreater && somethingIsSmaller ) {
			interaktionLinie[ line ] = true;
			ans += ( "<strong>⇒</strong> Die Linien schneiden sich."
				+ " Der Haupteffekt in Faktor " + labelLine.toUpperCase()
				+ " ist allein hierdurch mindestens eingeschränkt."
			);
		} else {
			ans += ( "<strong>⇒</strong> Die Linien schneiden sich nicht."
				+ " Der Haupteffekt in Faktor " + labelLine.toUpperCase()
				+ " bleibt hier erhalten."
			);
			if( somethingIsEqual ) {
				ans += ( " (Die Tatsache, dass sich die Linien tangieren, wird ignoriert.)" );
			}
		}
		return ans + "</p>";
	}

	tmp += writeTestOrdinal( 0, 0, 1 );
	if( faktorstufen[ 0 ] === 3 ) {
		tmp += writeTestOrdinal( 0, 0, 2 );
		tmp += writeTestOrdinal( 0, 1, 2 );
	}
	tmp += writeTestOrdinal( 1, 0, 1 );
	if( faktorstufen[ 1 ] === 3 ) {
		tmp += writeTestOrdinal( 1, 0, 2 );
		tmp += writeTestOrdinal( 1, 1, 2 );
	}

	if( interaktionLinie[ 0 ] === false && interaktionLinie[ 1 ] === false ) {
		tmp = ( "<p><strong>Ordinale</strong> Interaktion.<br />"
			+ "<emph>Keine</emph> der Profilkurven überschneidet sich, für beide Mittelwertsdiagramme."
			+ " Wenngleich die Profil-Linien nicht parallel sind, bleibt die Rangfolge der Faktorstufen überall gleich."
			+ " Die Interpretation der Haupteffekte ist <emph>nicht</emph> eingeschränkt."
			+ "</p>"
			+ tmp
		);
	} else if ( interaktionLinie[ 0 ] === true && interaktionLinie[ 1 ] === true ) {
		tmp = ( "<p><strong>Disordinale</strong> Interaktion.<br />"
			+ " Profilkurven überschneiden sich in beiden Mittelwertsdiagrammen."
			+ " Die Rangfolge der Faktorstufen variiert, damit verlieren beide Haupteffekte ihre globale Aussagekraft."
			+ "</p>"
			+ tmp
		);
	} else {
		tmp = ( "<p><strong>Semidisordinale / Hybride</strong> Interaktion.<br />"
			+ " Profilkurven überschneiden sich in einem der Mittelwertsdiagramme, aber nicht im anderen."
			+ " Die Rangfolge der Faktorstufen variiert in Faktor " + ( ( interaktionLinie[ 0 ] === true ) ? "A" : "B" )
			+ " , damit verliert dieser Haupteffekt seine globale Aussagekraft."
			+ " Der Haupteffekt in Faktor " + ( ( interaktionLinie[ 0 ] === false ) ? "A" : "B" )
			+ " bleibt. Er ist davon nicht betroffen und uneingeschränkt interpretierbar."
			+ "</p>"
			+ tmp
		);
	}
	divAnalyses[ 3 ].innerHTML = tmp;
}

let tAnimationStart: number | undefined = undefined;
let tAnimationMax = 500; // Duration of animation in milliseconds.
let animationProgress = 1;

function profilePlot( onlyAnimation = false ) {
	calcXPosMarker( animationProgress );
	drawLines();
	drawMarkers();
	if( onlyAnimation !== true ) {
		drawXLabel();
		drawLegend();
		writeAnalysis();
	}
}

function animationLoop( tNow: number ) {
	if( tAnimationStart === undefined ) {
		tAnimationStart = tNow;
	}
	animationProgress = ( tNow - tAnimationStart ) / tAnimationMax;
	// Keep in bounds of 0 % to 100 %. Also catches NaN.
	if( ( animationProgress > 1 ) || !( animationProgress >= 0 ) ) {
		animationProgress = 1;
		// Animation complete.
		tAnimationStart = undefined;
		profilePlot(); // Plot the result one final time.
	} else {
		// Continue with the animation.
		profilePlot( true );
		window.requestAnimationFrame( animationLoop );
	}
}

function changeAB() {
	if( tAnimationStart !== undefined ) {
		return; // Ongoing animation, ignore double request.
	}
	currentAbscissa = currentAbscissa === 0 ? 1 : 0;
	updatedLineAndStepData();
	window.requestAnimationFrame( animationLoop );
}

function setFaktorstufen( input: HTMLButtonElement, factor: number ) {
	const oldValue = faktorstufen[ factor ];
	const newValue = ( oldValue == 3 ) ? 2 : 3;
	faktorstufen[ factor ] = newValue;
	updatedLineAndStepData();

	input.innerHTML = input.innerHTML.slice( 0, -1 ) + oldValue;
	if( faktorstufen[ 0 ] === 2 ) {
		inputMWs[ 2 ].setAttribute( "disabled", "true" );
		inputMWs[ 5 ].setAttribute( "disabled", "true" );
	} else {
		inputMWs[ 2 ].removeAttribute( "disabled" );
		inputMWs[ 5 ].removeAttribute( "disabled" );
	}
	if( faktorstufen[ 1 ] === 2 ) {
		inputMWs[ 6 ].setAttribute( "disabled", "true" );
		inputMWs[ 7 ].setAttribute( "disabled", "true" );
	} else {
		inputMWs[ 6 ].removeAttribute( "disabled" );
		inputMWs[ 7 ].removeAttribute( "disabled" );
	}
	if( ( faktorstufen[ 0 ] === 2 ) || ( faktorstufen[ 1 ] === 2 ) ) {
		inputMWs[ 8 ].setAttribute( "disabled", "true" );
	} else {
		inputMWs[ 8 ].removeAttribute( "disabled" );
	}
	profilePlot();
}

function updateMW( input: HTMLInputElement, a: number, b: number ) {
	let newValue = +input.value;
	if( !( newValue >= 0 ) ) { newValue = 0; } // also catches NaN
	if( newValue > 7 ) { newValue = 7; }
	newValue = newValue << 0; // round to Integer
	zellenMW[ b ][ a ] = newValue; // apply changes
	input.value = "" + newValue; // give feedback
	profilePlot();
}

/** Given `zellenMW`, display that in the html input for user feedback.
	* Call once during init and after changeMwExample() or changeMwRandom()
	* made changes to `zellenMW`. */
function readBackMwInputs() {
	for( let ia = 0; ia < 3; ia++ ) {
		for( let ib = 0; ib < 3; ib++ ) {
			inputMWs[ ib * 3 + ia ].value = "" + zellenMW[ ib ][ ia ];
		}
	}
}
function changeMwExample() {
	const examples = [
		[[ 2, 5, 6 ], [ 3, 4, 7 ], [ 1, 2, 4 ]],
		[[ 1, 4, 5 ], [ 2, 5, 6 ], [ 3, 6, 7 ]],
		[[ 3, 4, 7 ], [ 2, 3, 6 ], [ 1, 2, 5 ]],
		[[ 3, 4, 5 ], [ 2, 3, 4 ], [ 3, 2, 5 ]],
		[[ 5, 4, 6 ], [ 5, 6, 4 ], [ 5, 3, 7 ]],
		[[ 4, 3, 5 ], [ 4, 3, 5 ], [ 4, 2, 6 ]],
		[[ 3, 4, 5 ], [ 2, 4, 6 ], [ 1, 4, 7 ]],
		[[ 3, 1, 3 ], [ 5, 7, 5 ], [ 4, 4, 4 ]],
		[[ 2, 4, 3 ], [ 5, 7, 6 ], [ 3, 1, 2 ]],
		[[ 7, 3, 2 ], [ 6, 2, 1 ], [ 5, 1, 3 ]],
		// [[,,], [,,], [,,]],
	]
	const randomExample = examples[ ( Math.random() * examples.length ) << 0 ];
	// Copy Array
	zellenMW[ 0 ] = randomExample[ 0 ].map( x => x );
	zellenMW[ 1 ] = randomExample[ 1 ].map( x => x );
	zellenMW[ 2 ] = randomExample[ 2 ].map( x => x );
	readBackMwInputs();
	profilePlot();
}
function changeMwRandom() {
	for( let ia = 0; ia < 3; ia++ ) {
		for( let ib = 0; ib < 3; ib++ ) {
			const tmp = ( ( Math.random() * 7 ) << 0 ) + 1
			zellenMW[ ib ][ ia ] = tmp;
		}
	}
	readBackMwInputs();
	profilePlot();
}

// Once only calls to initialize stuff.
addAccordionHandler();
// Add icons to table heading
document.querySelectorAll( ".tdLabelA" ).forEach( ( td, iTd ) => {
	td.innerHTML = ( '<svg viewBox="0 0 0.8 0.8" role="img" display="inline">'
		+ drawMarker( 0.4, 0.4, iTd, -1 )
		+ '</svg>'
		+ td.innerHTML
	);
} );
// Initiate UI
readBackMwInputs();
updatedLineAndStepData();
profilePlot(); // Call once for initial drawing.

// Export for inline HTML handlers
Object.assign( window, {
	changeAB,
	setFaktorstufen,
	updateMW,
	changeMwExample,
	changeMwRandom,
} );
