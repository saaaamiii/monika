// The guest wall on Netlify: lib/wall.mjs (copied here as wall-core.mjs by
// scripts/export-static.mjs) over Netlify Blobs. The couple's actions (removing
// a post, saving the message wording) need no key: see below.
import { getStore } from '@netlify/blobs';
import { createWall, handleWall } from './wall-core.mjs';

export default async (request, context) => {
  const store = getStore({ name: 'guest-wall', consistency: 'strong' });
  const wall = createWall({
    get: async key => { const data = await store.get(key, { type: 'arrayBuffer' }); return data ? new Uint8Array(data) : null; },
    set: (key, bytes) => store.set(key, bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength)),
    remove: key => store.delete(key),
    keys: async prefix => (await store.list({ prefix })).blobs.map(blob => blob.key),
  });
  // No key: the couple chose to keep /manage/ private by not sharing its
  // address, so removing a post or saving the message wording is open.
  return handleWall(wall, request, { who: context.ip || 'unknown', isCouple: async () => true });
};

export const config = { path: ['/api/wall/*'] };
