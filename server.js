const express = require('express');
const axios = require('axios');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.get('/api/fun-fact', async (req, res) => {
    try {
        const response = await axios.get(`https://uselessfacts.jsph.pl/api/v2/facts/random?language=en`);
        const { text } = response.data;
        res.json({ 'fact': text });
    } catch (error) {
        res.status(500).json({ error: 'Could not fetch fun fact :(' });
    }
});

app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});