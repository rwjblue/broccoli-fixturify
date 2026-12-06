# Broccoli Fixturify

[![CI](https://github.com/rwjblue/broccoli-fixturify/actions/workflows/ci.yml/badge.svg)](https://github.com/rwjblue/broccoli-fixturify/actions/workflows/ci.yml)

## Usage

Create a Broccoli source node whose contents are created by
[fixturify](https://github.com/joliss/node-fixturify) rather than coming from
the file system:

```javascript
import Fixturify from 'broccoli-fixturify';

const desiredDirectory = {
  'foo.txt': 'foo.txt contents',
  'subdir': {
    'bar.txt': 'bar.txt contents'
  }
}

const node = new Fixturify(desiredDirectory);
```

This package is ESM only and needs Node 14.14 or newer.

## Documentation

### `new Fixturify(fixturifyObjectTree, options)`

`fixturifyObjectTree` *{Object}*

This will be used by `fixturify` to generate a directory tree based on the file input.

`options.annotation` *{String}*

Optional. Describes this node in build output, to tell instances apart.

## ZOMG!!! TESTS?!?!!?

I know, right?

Running the tests:

```sh
pnpm install
pnpm test
```

## License

This project is distributed under the MIT license.
