/*
 * Copyright The OpenTelemetry Authors
 * SPDX-License-Identifier: Apache-2.0
 */

// Use connect from an ES module:
//    node --experimental-loader=@opentelemetry/instrumentation/hook.mjs use-connect.mjs

import { ConnectInstrumentation } from '../../dist/index.mjs';

// An instrumentation is enabled when it is constructed.
new ConnectInstrumentation();

import connect from 'connect';

const app = connect();
app.use((_req, res) => res.end('ok'));

console.log(JSON.stringify({ app: typeof app, use: typeof app.use }));
