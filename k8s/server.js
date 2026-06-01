const express = require("express");
const os = require("os");

const app = express();
const port = process.env.PORT || 3000;

let visitorCount = 0;

app.get("/", (req, res) => {
  visitorCount += 1;

  const timestamp = new Date().toISOString();
  const containerId = os.hostname();

  res.send(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>AWS Docker Kubernetes Project</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            background: #f4f6f8;
            color: #222;
            padding: 40px;
          }
          .card {
            max-width: 700px;
            margin: auto;
            background: white;
            padding: 30px;
            border-radius: 12px;
            box-shadow: 0 4px 14px rgba(0,0,0,0.12);
          }
          h1 {
            color: #2563eb;
          }
          .item {
            margin: 12px 0;
            font-size: 18px;
          }
          .label {
            font-weight: bold;
          }
        </style>
      </head>
      <body>
        <div class="card">
          <h1>Node.js App Running on Kubernetes</h1>

          <div class="item">
            <span class="label">Current Timestamp:</span> ${timestamp}
          </div>

          <div class="item">
            <span class="label">Container ID / Hostname:</span> ${containerId}
          </div>

          <div class="item">
            <span class="label">Visitor Counter:</span> ${visitorCount}
          </div>

          <p>This application is containerized with Docker, stored in Amazon ECR, and deployed to Kubernetes using Minikube on AWS EC2.</p>
        </div>
      </body>
    </html>
  `);
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    timestamp: new Date().toISOString(),
    containerId: os.hostname()
  });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});