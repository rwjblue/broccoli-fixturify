import Plugin from 'broccoli-plugin';
import fixturify from 'fixturify';

export interface FixturifyOptions {
  annotation?: string;
}

export default class Fixturify extends Plugin {
  fixture: fixturify.DirJSON;

  constructor(fixture: fixturify.DirJSON, options: FixturifyOptions = {}) {
    super([], {
      annotation: options.annotation,
    });

    this.fixture = fixture;
  }

  build(): void {
    fixturify.writeSync(this.outputPath, this.fixture);
  }
}
