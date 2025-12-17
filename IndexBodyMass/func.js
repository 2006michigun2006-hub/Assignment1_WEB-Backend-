const express = require('express');
const app = express();
app.use(express.urlencoded({ 
    extended: true 
}));
app.use(express.static(__dirname));
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/program.html');
});
app.post('/calculate-bmi', (req, res) => {
    const w = parseFloat(req.body.weight);
    const h = parseFloat(req.body.height);
    if(w <= 0 || h <= 0) {
        return res.send("Oops, sorry, but the number is equal or smaller than zero. <a href='/'>Go back!</a>");
    }
    const bmi = (w / (h**2)).toFixed(1); 
    let result = "";
    let color = "";
    if(bmi < 18.5) { 
        result = "Underweight, you better eat Hamburgers and drink coke!🦅"; color = "blue"; 
    } else if(bmi < 25) { 
        result = "Normal Weight, Great Job!"; color = "green"; 
    } else if(bmi < 30) { 
        result = "Overweight, so you have to do exercises and eat less!"; color = "orange"; 
    } else { 
        result = "Obese, which means you have many issues with health and you won't go to army!"; color = "red"; 
    }
    res.send(`
        <link rel="stylesheet" href="krasota.css">
        <div class="container">
            <h1>
                Yours and only yours BMI: ${bmi}
            </h1>
            <h2 style="color: ${color}">${result}</h2>
            <a href="/">
                Back
            </a>
        </div>
    `);
});
app.listen(3000, () => 
    console.log("It is only seen in terminal, ehh... But program is running;)"));