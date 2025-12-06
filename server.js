const http = require('http');
const url = require('url');
const { fetchUserData, fetchPostData, fetchTodoData } = require('./helpers');

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const path = parsedUrl.pathname;
    const query = parsedUrl.query;

    if (req.method === 'GET' && path === '/') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        return res.end(`
            <h1>Welcome to the Node.js Proxy Server</h1>
            <p>Available Endpoints:</p>
            <ul>
                <li>GET /users?id=1</li>
                <li>GET /posts?id=1</li>
                <li>GET /todos?id=1</li>
            </ul>
        `);
    }

    if (req.method === 'GET' && path === '/users') {
        const id = query.id;
        if (!id) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            return res.end(JSON.stringify({ error: "Missing 'id' query parameter" }));
        }
        fetchUserData(id, (error, data) => {
            if (error) {
                res.writeHead(500, { 'Content-Type': 'application/json' });
                return res.end(JSON.stringify({ error: "Failed to fetch user data" }));
            }
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(data));
        });
        return;
    }

    if (req.method === 'GET' && path === '/posts') {
        const id = query.id;
        if (!id) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            return res.end(JSON.stringify({ error: "Missing 'id' query parameter" }));
        }
        fetchPostData(id, (error, data) => {
            if (error) {
                res.writeHead(500, { 'Content-Type': 'application/json' });
                return res.end(JSON.stringify({ error: "Failed to fetch post data" }));
            }
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(data));
        });
        return;
    }

    if (req.method === 'GET' && path === '/todos') {
        const id = query.id;
        if (!id) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            return res.end(JSON.stringify({ error: "Missing 'id' query parameter" }));
        }
        fetchTodoData(id, (error, data) => {
            if (error) {
                res.writeHead(500, { 'Content-Type': 'application/json' });
                return res.end(JSON.stringify({ error: "Failed to fetch todo data" }));
            }
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(data));
        });
        return;
    }

    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
        error: "Route not found",
        available_endpoints: [
            "/users?id=1",
            "/posts?id=1",
            "/todos?id=1"
        ]
    }));
});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
