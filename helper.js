const http = require('http');

function fetchUserData(userId, callback) {
    const apiUrl = `http://jsonplaceholder.typicode.com/users/${userId}`;
    http.get(apiUrl, (response) => {
        let data = '';
        response.on('data', chunk => data += chunk);
        response.on('end', () => {
            try {
                const userData = JSON.parse(data);
                const formattedData = {
                    id: userData.id,
                    name: userData.name,
                    username: userData.username,
                    email: userData.email,
                    city: userData.address?.city,
                    company: userData.company?.name
                };
                callback(null, formattedData);
            } catch (error) {
                callback(error, null);
            }
        });
    }).on('error', error => callback(error, null));
}

function fetchPostData(postId, callback) {
    const apiUrl = `http://jsonplaceholder.typicode.com/posts/${postId}`;
    http.get(apiUrl, (response) => {
        let data = '';
        response.on('data', chunk => data += chunk);
        response.on('end', () => {
            try {
                const postData = JSON.parse(data);
                const formattedData = {
                    id: postData.id,
                    userId: postData.userId,
                    title: postData.title,
                    body: postData.body
                };
                callback(null, formattedData);
            } catch (error) {
                callback(error, null);
            }
        });
    }).on('error', error => callback(error, null));
}

function fetchTodoData(todoId, callback) {
    const apiUrl = `http://jsonplaceholder.typicode.com/todos/${todoId}`;
    http.get(apiUrl, (response) => {
        let data = '';
        response.on('data', chunk => data += chunk);
        response.on('end', () => {
            try {
                const todoData = JSON.parse(data);
                const formattedData = {
                    id: todoData.id,
                    userId: todoData.userId,
                    title: todoData.title,
                    completed: todoData.completed
                };
                callback(null, formattedData);
            } catch (error) {
                callback(error, null);
            }
        });
    }).on('error', error => callback(error, null));
}

module.exports = { fetchUserData, fetchPostData, fetchTodoData };
