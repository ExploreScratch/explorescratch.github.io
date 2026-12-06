<div align="center"><img src="./src/public/assets/icon.svg"></div>
<h1 align="center">ExploreScratch</h1>

Open-source website made by Scratchers for Scratchers, featuring articles from the community as well as other Scratch-related tools.

## Cloning
Clone the repository
```bash
git clone https://github.com/ExploreScratch/explorescratch.github.io.git
git clone https://github.com/ExploreScratch/server.git
```

Build article HTML
```bash
npm run build
```

The site homepage will be located at `src/public/index.html`. 

## Editing
Should you wish to change the production routes, they are located at `src/config.json` as well as `src/public/scripts/constants.js`.

The server repository is updated on a cron job and is responsible for compiling the front page projects as well as the explore page results. If you wish to change how it works you may point the site production routes toward your local copy of the server.

## Contributing
Contributions such as article pull requests or changes to the code are allowed, though being merged is not a given. I'll review all requested changes and bug reports.
