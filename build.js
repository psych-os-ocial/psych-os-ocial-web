
const fs = require( "node:fs/promises" );
const path = require( "node:path" );
const esbuild = require( "esbuild" );
const less = require( "less" );

const root = __dirname;
const sourceDirectory = path.join( root, "src" );
const outputDirectory = path.join( root, "dist" );

async function copyWebsiteFiles( directory ) {
	const entries = await fs.readdir( directory, { withFileTypes: true } );
	for( const entry of entries ) {
		const sourcePath = path.join( directory, entry.name );
		if( entry.isDirectory() ) {
			await copyWebsiteFiles( sourcePath );
		} else if( entry.name.endsWith( ".html" ) || entry.name.endsWith( ".pdf" ) ) {
			const relativePath = path.relative( sourceDirectory, sourcePath );
			const outputPath = path.join( outputDirectory, relativePath );
			await fs.mkdir( path.dirname( outputPath ), { recursive: true } );
			await fs.copyFile( sourcePath, outputPath );
		}
	}
}

async function compileLess( inputPath, outputPath ) {
	const source = await fs.readFile( inputPath, "utf8" );
	const result = await less.render( source, { filename: inputPath } );
	await fs.mkdir( path.dirname( outputPath ), { recursive: true } );
	await fs.writeFile( outputPath, result.css );
}

async function build() {
	const isDebugBuild = process.argv[ 2 ] === "debug";

	await copyWebsiteFiles( sourceDirectory );
	await fs.copyFile(
		path.join( root, "licence.md" ),
		path.join( outputDirectory, "licence.md" ),
	);
	await Promise.all( [
		compileLess(
			path.join( sourceDirectory, "main.less" ),
			path.join( outputDirectory, "assets/site.css" ),
		),
		compileLess(
			path.join( sourceDirectory, "for-meth/mehrfaktoriell/mehrfaktoriell.less" ),
			path.join(
				outputDirectory,
				"for-meth/mehrfaktoriell/mehrfaktoriell.css",
			),
		),
		esbuild.build( {
			entryPoints: {
				"assets/email-links": "src/shared/email-links.ts",
				"statistik-1/uebungsfragen/index":
					"src/statistik-1/uebungsfragen/index.ts",
				"for-meth/uebungsfragen/index":
					"src/for-meth/uebungsfragen/index.ts",
				"for-meth/mehrfaktoriell/mehrfaktoriell":
					"src/for-meth/mehrfaktoriell/mehrfaktoriell.ts",
			},
			bundle: true,
			format: "iife",
			target: [ "es2020" ],
			minify: !isDebugBuild,
			outdir: "dist",
		} ),
	] );
}

build().catch( error => {
	console.error( error );
	process.exitCode = 1;
} );
