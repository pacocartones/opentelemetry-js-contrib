/*
 * Copyright The OpenTelemetry Authors
 * SPDX-License-Identifier: Apache-2.0
 */

import * as testUtils from '@opentelemetry/contrib-test-utils';
import * as assert from 'assert';

describe('lru-memoizer ESM', () => {
  it('should keep memoizer and memoizer.sync working with an ESM default import', async () => {
    await testUtils.runTestFixture({
      cwd: __dirname,
      argv: ['fixtures/use-lru-memoizer.mjs'],
      env: {
        NODE_OPTIONS:
          '--experimental-loader=@opentelemetry/instrumentation/hook.mjs',
        NODE_NO_WARNINGS: '1',
      },
      checkResult: (err, stdout, stderr) => {
        assert.ifError(err);
        assert.match(stdout, /"asyncResult":"async a","syncResult":"sync b"/);
      },
    });
  });
});
