import express from 'express';
import fetch from 'node-fetch';
import dayjs from 'dayjs';
const app = express();
app.set("view engine", "ejs");
app.use(express.static("public"));

app.use((req, res, next) => {
    res.locals.currentTime = dayjs().format('MMMM D, YYYY - h:mm:ss A');
    next();
});

app.get('/', (req, res) => {
    res.render("index")
});

app.get('/topic', (req, res) => {
    res.render("topic")
});

app.get('/how', async(req, res) => {
    let url = "https://en.wikipedia.org/api/rest_v1/page/summary/Reverse_engineering";

    let response = await fetch(url);

    let data = await response.json();

    res.render("how", {"definition": data.extract})
});

app.get('/progress', (req, res) => {
    res.render("progress")
});

app.listen(3000, () => {
   console.log('server started');
});