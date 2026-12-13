/*
 * Copyright The OpenTelemetry Authors
 * SPDX-License-Identifier: Apache-2.0
 */

// Use lru-memoizer from an ES module:
//    node --experimental-loader=@opentelemetry/instrumentation/hook.mjs use-lru-memoizer.mjs

import { createTestNodeSdk } from '@opentelemetry/contrib-test-utils';

import { LruMemoizerInstrumentation } from '../../dist/index.mjs';

const sdk = createTestNodeSdk({
  serviceName: 'use-lru-memoizer',
  instrumentations: [new LruMemoizerInstrumentation()],
});
sdk.start();

import memoizer from 'lru-memoizer';

const memoized = memoizer({
  max: 10,
  load: (key, callback) => callback(null, `async ${key}`),
  hash: key => key,
});
const asyncResult = await new Promise((resolve, reject) => {
  memoized('a', (err, result) => (err ? reject(err) : resolve(result)));
});

const memoizedSync = memoizer.sync({
  max: 10,
  load: key => `sync ${key}`,
  hash: key => key,
});
const syncResult = memoizedSync('b');

console.log(JSON.stringify({ asyncResult, syncResult }));

await sdk.shutdown();
