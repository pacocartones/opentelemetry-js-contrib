/*
 * Copyright The OpenTelemetry Authors
 * SPDX-License-Identifier: Apache-2.0
 */

import * as assert from 'assert';
import { execFile } from 'child_process';
import { promisify } from 'util';

describe('connect ESM', () => {
  it('should keep connect() working with an ESM default import', async () => {
    const { stdout } = await promisify(execFile)(
      process.execPath,
      ['fixtures/use-connect.mjs'],
      {
        cwd: __dirname,
        env: {
          ...process.env,
          NODE_OPTIONS:
            '--experimental-loader=@opentelemetry/instrumentation/hook.mjs',
          NODE_NO_WARNINGS: '1',
        },
      }
    );
    assert.match(stdout, /"app":"function","use":"function"/);
  });
});
