import { app } from './index';
import http from 'http';

let server: http.Server;

beforeAll((done) => {
  server = app.listen(0, done);
});

afterAll((done) => {
  server.close(done);
});

function request(method: string, path: string, body?: Record<string, unknown>): Promise<{ status: number; data: Record<string, unknown> }> {
  return new Promise((resolve, reject) => {
    const address = server.address();
    if (!address || typeof address === 'string') {
      reject(new Error('Server not started'));
      return;
    }
    const options: http.RequestOptions = {
      hostname: 'localhost',
      port: address.port,
      path,
      method,
      headers: { 'Content-Type': 'application/json' },
    };
    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => (data += chunk));
      res.on('end', () => {
        resolve({ status: res.statusCode || 0, data: JSON.parse(data) });
      });
    });
    req.on('error', reject);
    if (body) req.write(JSON.stringify(body));
    req.end();
  });
}

describe('TODO API', () => {
  test('GET /api/todos returns empty array initially', async () => {
    const res = await request('GET', '/api/todos');
    expect(res.status).toBe(200);
    expect(res.data).toEqual([]);
  });

  test('POST /api/todos creates a todo', async () => {
    const res = await request('POST', '/api/todos', { title: 'Test todo' });
    expect(res.status).toBe(201);
    expect(res.data).toMatchObject({ title: 'Test todo', completed: false });
  });

  test('POST /api/todos without title returns 400', async () => {
    const res = await request('POST', '/api/todos', {});
    expect(res.status).toBe(400);
  });

  test('PATCH /api/todos/:id toggles completed', async () => {
    const create = await request('POST', '/api/todos', { title: 'Toggle test' });
    const id = (create.data as { id: number }).id;
    const res = await request('PATCH', `/api/todos/${id}`);
    expect(res.status).toBe(200);
    expect(res.data).toMatchObject({ completed: true });
  });

  test('DELETE /api/todos/:id removes a todo', async () => {
    const create = await request('POST', '/api/todos', { title: 'Delete test' });
    const id = (create.data as { id: number }).id;
    const res = await request('DELETE', `/api/todos/${id}`);
    expect(res.status).toBe(200);
  });

  test('PATCH /api/todos/:id with invalid id returns 404', async () => {
    const res = await request('PATCH', '/api/todos/9999');
    expect(res.status).toBe(404);
  });
});
