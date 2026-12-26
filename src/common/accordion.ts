
/** Add accordion fold/unfold behavior. */
export function addAccordionHandler(): void {
	let scrollTimeout: number | undefined = undefined;
	document.querySelectorAll<HTMLButtonElement>( ".accordion-toggle" ).forEach( button => {
		button.addEventListener( "click", () => {
			const divAccordion = button.closest( ".accordion" );
			if( !divAccordion ) {
				return;
			}
			if( divAccordion.classList.contains( "opened" ) ) {
				divAccordion.classList.remove( "opened" );
				button.setAttribute( "aria-expanded", "false" );
			} else {
				divAccordion.classList.add( "opened" );
				button.setAttribute( "aria-expanded", "true" );
				clearTimeout( scrollTimeout );
				scrollTimeout = setTimeout( () => {
					divAccordion.scrollIntoView({ behavior: "smooth" });
					scrollTimeout = undefined;
				}, 200 );
			}
		} );
	} );
}
