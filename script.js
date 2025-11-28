function openPage(title) {
  const newTab = window.open("", "_blank");

  newTab.document.write(`
    <html>
    <head>
      <title>${title}</title>
      <link rel="stylesheet" href="style.css">
    </head>
    <body class="popup-body">
      <div class="popup-box">
        <h2>${title}</h2>
        <p>This is the ${title} page.</p>
      </div>
    </body>
    </html>
  `);
}
