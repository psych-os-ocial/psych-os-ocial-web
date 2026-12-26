
/** Like number.toFixed(), but can cut trailing zeros. */
export function numToFixedMax( num: number, digits: number ) {
	let ans = num.toFixed( digits );
	while( ans[ ans.length - 1 ] === "0" ) {
		ans = ans.slice( 0, -1 );
	}
	if( ans[ ans.length - 1 ] === "." ) {
		ans = ans.slice( 0, -1 );
	}
	return ans;
}
