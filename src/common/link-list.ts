
export interface linkListItem {
	title: string;
	short: string;
	type: "download" | "link";
	href: string;
};

/** Parses the given links and writes them to the DOM,
 * inside the <ul class="link-list"> element. */
export function writeLinkList( list: linkListItem[] ): void {
	const ul = document.querySelector( "ul.link-list" )! as HTMLUListElement;
	let html = "";
	for ( const item of list ) {
		html += '<li><div class="link-list-content">'
			+ '<h2>' + item.title + '</h2>'
			+ '<p>' + item.short + '</p>'
			+ '</div><a class="button-link';
		if( item.type === "download" ) {
			html += ' secondary" href="lernmaterial/' + item.href + '" download>PDF herunterladen';
		} else {
			html += '" href="' + item.href + '">Applikation öffnen';
		}
		html += '</a></li>';
	}
	ul.innerHTML = html;
}
