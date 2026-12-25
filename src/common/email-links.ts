
document.querySelectorAll<HTMLAnchorElement>( "[data-emil-prot-A]" )
	.forEach( link => {
		const user0 = link.dataset.emilProtA;
		const user1 = link.dataset.emilProtC;
		const domain = link.dataset.emilProtB;
		if( !user0 || !user1 || !domain ) {
			return;
		}
		function rot17( str: string ): string {
			return str.replace( /[a-zA-Z]/g, char => {
				const base = char <= "Z" ? 65 : 97;
				return String.fromCharCode( ( ( char.charCodeAt( 0 ) - base + 17 ) % 26 ) + base );
			} );
		}
		const email = rot17( user0 ) + user1 + "@" + domain.replace( "#", "." );
		link.href = "mailto:" + email;
		link.textContent = email;
		link.removeAttribute( "data-emil-prot-A" );
		link.removeAttribute( "data-emil-prot-B" );
		link.removeAttribute( "data-emil-prot-C" );
	} );
