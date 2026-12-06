import fs from 'fs';
import expect from 'expect.js';
import broccoli from 'broccoli';

import Fixturify from '../dist/index.js';

let builder;

describe('broccoli-fixturify', function () {
  afterEach(function () {
    if (builder) {
      return builder.cleanup();
    }
  });

  // Broccoli before 3 returns the output directory from build(), newer versions expose it on the builder.
  async function build(node) {
    builder = new broccoli.Builder(node);
    const result = await builder.build();
    return result ? result.directory : builder.outputPath;
  }

  it('creates the files specified with fixturify', async function () {
    const fixture = {
      'foo.txt': 'foo.txt contents',
      subdir: {
        'bar.txt': 'bar.txt contents',
      },
    };

    const directory = await build(new Fixturify(fixture));

    expect(fs.readFileSync(directory + '/foo.txt', { encoding: 'utf8' })).to.eql(
      fixture['foo.txt']
    );
    expect(fs.readFileSync(directory + '/subdir/bar.txt', { encoding: 'utf8' })).to.eql(
      fixture.subdir['bar.txt']
    );
  });

  it('creates empty directories', async function () {
    const directory = await build(new Fixturify({ empty: {} }));

    expect(fs.readdirSync(directory + '/empty')).to.eql([]);
  });

  it('uses the annotation option when provided', function () {
    expect(String(new Fixturify({}, { annotation: 'my annotation' }))).to.equal(
      '[Fixturify: my annotation]'
    );
  });

  it('has no annotation by default', function () {
    expect(String(new Fixturify({}))).to.equal('[Fixturify]');
  });
});
