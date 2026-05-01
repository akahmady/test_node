const express = require('express');
const app = express();

// استخدام المنفذ الديناميكي لـ Vercel
const port = process.env.PORT || 3000;

let req_counter = 0;

app.get('/', (req, res) => {
    req_counter++;
    console.log("Request Number: " + req_counter);
    
    // إرسال صفحة HTML بتنسيق CSS مدمج
    res.send(`
    <!DOCTYPE html>
    <html lang="ar" dir="rtl">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>AK Ahmad Project</title>
        <style>
            body {
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                background-color: #121212;
                color: #e0e0e0;
                display: flex;
                justify-content: center;
                align-items: center;
                height: 100vh;
                margin: 0;
            }
            .card {
                background-color: #1e1e1e;
                padding: 2rem;
                border-radius: 15px;
                box-shadow: 0 10px 30px rgba(0,0,0,0.5);
                text-align: center;
                border: 1px solid #333;
                max-width: 400px;
                width: 90%;
            }
            h1 { color: #00cfb4; margin-bottom: 0.5rem; }
            p { font-size: 1.2rem; color: #b0b0b0; }
            .counter {
                font-size: 3rem;
                font-weight: bold;
                color: #ffffff;
                margin: 1rem 0;
                display: block;
            }
            .badge {
                background: #00cfb4;
                color: #000;
                padding: 5px 15px;
                border-radius: 20px;
                font-size: 0.8rem;
                font-weight: bold;
            }
        </style>
    </head>
    <body>
        <div class="card">
            <span class="badge">Vercel Live</span>
            <h1>Ak Ahmad</h1>
            <p>تجربة عدد الريكويست</p>
            <span class="counter">${req_counter}</span>
            <p style="font-size: 0.9rem;">تحديث الصفحة لزيادة العداد</p>
            <p style="font-size: 0.9rem;"> ak&jaa.co  </p>
        </div>
    </body>
    </html>
    `);
});

// ملاحظة لـ Vercel: لا نحتاج لـ '0.0.0.0' بشكل صريح هنا
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});