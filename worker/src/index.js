// Placeholder Worker. The game-room relay (WebSockets + Durable Objects)
// replaces this in phase 1, the school network test.
export default {
  async fetch() {
    return new Response("Mindfield relay: online", {
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  },
};
