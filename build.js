
const fs = require( "node:fs/promises" );
const path = require( "node:path" );
const esbuild = require( "esbuild" );
const less = require( "less" );

const root = __dirname;
const sourceDirectory = path.join( root, "src" );
const outputDirectory = path.join( root, "dist" );

async function findFiles( directory, extension ) {
	const entries = await fs.readdir( directory, { withFileTypes: true } );
	const files = [];
	for( const entry of entries ) {
		const sourcePath = path.join( directory, entry.name );
		if( entry.isDirectory() ) {
			files.push( ...await findFiles( sourcePath, extension ) );
		} else if( entry.name.endsWith( extension ) ) {
			files.push( sourcePath );
		}
	}
	return files;
}

async function copyWebsiteFiles( directory = sourceDirectory ) {
	const entries = await fs.readdir( directory, { withFileTypes: true } );
	for( const entry of entries ) {
		const sourcePath = path.join( directory, entry.name );
		if( entry.isDirectory() ) {
			await copyWebsiteFiles( sourcePath );
		} else if( entry.name.endsWith( ".html" ) ) {
			const relativePath = path.relative( sourceDirectory, sourcePath );
			const outputPath = path.join( outputDirectory, relativePath );
			await fs.mkdir( path.dirname( outputPath ), { recursive: true } );
			await fs.copyFile( sourcePath, outputPath );
		}
	}
}

async function copyLernmaterial() {
	const pdfFiles = await findFiles( sourceDirectory, ".pdf" );
	await Promise.all( pdfFiles.map( async ( inputPath ) => {
		if( path.basename( path.dirname( inputPath ) ) !== "lernmaterial" ) {
			return;
		}
		const relativePath = path.relative( sourceDirectory, inputPath );
		const outputPath = path.join( outputDirectory, relativePath );
		await fs.mkdir( path.dirname( outputPath ), { recursive: true } );
		await fs.copyFile( inputPath, outputPath );
	} ) );
}

async function copyOthers() {
	// File in root directory.
	await fs.copyFile(
		path.join( root, "licence.md" ),
		path.join( outputDirectory, "licence.md" ),
	);
	// Files in src directory.
	const inputPath = path.join( sourceDirectory, "common", "ico.png" );
	const outputPath = path.join( outputDirectory, "common", "ico.png" );
	await fs.mkdir( path.dirname( outputPath ), { recursive: true } );
	await fs.copyFile( inputPath, outputPath );
}

async function compileLess( inputPath, outputPath ) {
	const source = await fs.readFile( inputPath, "utf8" );
	const result = await less.render( source, { filename: inputPath } );
	await fs.mkdir( path.dirname( outputPath ), { recursive: true } );
	await fs.writeFile( outputPath, result.css );
}

async function buildJS( isDebugBuild ) {
	const typeScriptFiles = await findFiles( sourceDirectory, ".ts" );
	await esbuild.build( {
		entryPoints: typeScriptFiles,
		outbase: sourceDirectory,
		outdir: outputDirectory,
		bundle: true,
		format: "iife",
		target: [ "es2020" ],
		minify: !isDebugBuild,
	} );
}

async function buildCSS() {
	const lessFiles = await findFiles( sourceDirectory, ".less" );
	await Promise.all( lessFiles.map( async ( inputPath ) => {
		const relativePath = path.relative( sourceDirectory, inputPath );
		const outputPath = path.join(
			outputDirectory,
			relativePath.slice( 0, -".less".length ) + ".css",
		);
		await compileLess( inputPath, outputPath );
	} ) );
}

async function build() {
	const timeStart = Date.now();
	const isDebugBuild = ( ~process.argv.indexOf( "debug" ) ? true : false );
	console.log( `Building ${ isDebugBuild ? "debug " : "" }...` );

	/** Clean build folder */
	await fs.rm( "dist", { recursive: true, force: true } );
	await fs.mkdir( outputDirectory, { recursive: true } );
	console.log( "... cleaned /dist/" );

	await copyWebsiteFiles();
	await copyLernmaterial();
	await copyOthers();
	console.log( "... copied files" );

	await Promise.all( [
		buildJS( isDebugBuild )
			.then( console.log( "... built js" ) ),
		buildCSS()
			.then( console.log( "... built css" ) ),
	] );

	const timeEnd = Date.now();
	const buildTimeInSec = ( timeEnd - timeStart ) / 1000;
	console.log( "Finished in " + buildTimeInSec.toFixed( 3 ) + " s." )
}

build().catch( error => {
	console.error( error );
	process.exitCode = 1;
} );
