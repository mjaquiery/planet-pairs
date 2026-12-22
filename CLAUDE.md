# Notes for working on this repo

## Versions

Bump the version in every pull request that changes the app, following semver:

- **minor** for a new feature
- **patch** for a fix or small tweak
- **major** for a change that breaks saved games or stats, or a rethink of the game

Use `npm version <minor|patch|major> --no-git-tag-version`, which updates
`package.json` and `package-lock.json` together. The home screen shows the
version, so this is how a new release is spotted on the device.
