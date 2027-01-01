export const notFound = site => `<!DOCTYPE html>
<html lang="nl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Pagina niet gevonden | ${site.name}</title>
<meta name="robots" content="noindex">
<link rel="icon" href="/assets/icon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/assets/style.css">
</head>
<body class="lost">
<main id="main">
  <div class="sign"><h1>Deze weg loopt dood</h1><p lang="en">This road is a dead end</p></div>
  <p><a href="/">Naar ${site.name}</a> <a href="/en/" lang="en">English</a></p>
</main>
</body>
</html>
`;
