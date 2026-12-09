const ports = new Set();
let eventSource = null;

function initSSE() {
  if (eventSource) return;

  eventSource = new EventSource('/events');

  eventSource.onmessage = (event) => {
    for (const port of ports) {
      port.postMessage({ type: 'message', data: event.data });
    }
  };

  eventSource.onerror = () => {
    for (const port of ports) {
      port.postMessage({ type: 'error' });
    }
  };
}

self.onconnect = (e) => {
  const port = e.ports[0];
  ports.add(port);
  initSSE();

  port.onmessage = (msg) => {
    if (msg.data === 'disconnect') {
      ports.delete(port);
      if (ports.size === 0 && eventSource) {
        eventSource.close();
        eventSource = null;
      }
    }
  };

  port.start();
};


// ------ main.js ------
const worker = new SharedWorker('worker.js');

worker.port.onmessage = (event) => {
  if (event.data.type === 'message') {
    console.log('Received SSE:', event.data.data);
  }
};

worker.port.start();

window.addEventListener('beforeunload', () => {
  worker.port.postMessage('disconnect');
});



// ------ other.option.js ------
// Service Worker or Cloudflare Worker
export default {
  async fetch(request) {
    const { readable, writable } = new TransformStream();
    const writer = writable.getWriter();
    const encoder = new TextEncoder();

    const sendEvent = async (data) => {
      await writer.write(encoder.encode(`data: ${JSON.stringify(data)}\n\n`));
    };

    // Stream updates asynchronously
    (async () => {
      try {
        for (let i = 1; i <= 5; i++) {
          await sendEvent({ count: i, time: new Date().toISOString() });
          await new Promise((r) => setTimeout(r, 1000));
        }
      } finally {
        await writer.close();
      }
    })();

    return new Response(readable, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    });
  },
};
