require("./instrument.js");

const email = require("@sendgrid/mail");
const Sentry = require("@sentry/node");
const express = require("express");
const routes = require("./src/routes/routes.route");
const cors = require("cors");
const juice = require('juice')

email.setApiKey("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");
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());
app.use(routes);

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/send-email", async (req, res) => {
  const emailContent = {
    to: "gabrielangelolira@gmail.com",
    from: "gabrielangelodigitalcollege@gmail.com",
    subject: "Sending an email using SendGrid Ângelo ç",
    html: juice(`<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Confirmação de Ordem de Serviço</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        
        body {
            background-color: #f5f7fa;
            color: #333;
            line-height: 1.6;
            padding: 20px;
        }
        
        .container {
            max-width: 600px;
            margin: 0 auto;
            background: white;
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
        }
        
        .header {
            background: linear-gradient(135deg, #4b6cb7 0%, #182848 100%);
            color: white;
            padding: 25px;
            text-align: center;
        }
        
        .header h1 {
            font-size: 24px;
            margin-bottom: 10px;
        }
        
        .content {
            padding: 30px;
        }
        
        .success-message {
            text-align: center;
            margin-bottom: 25px;
        }
        
        .success-icon {
            color: #28a745;
            font-size: 48px;
            margin-bottom: 15px;
        }
        
        .info-box {
            background: #f8f9fa;
            border-left: 4px solid #4b6cb7;
            padding: 15px;
            margin-bottom: 20px;
            border-radius: 4px;
        }
        
        .info-item {
            display: flex;
            justify-content: space-between;
            margin-bottom: 12px;
            padding-bottom: 12px;
            border-bottom: 1px solid #eee;
        }
        
        .info-item:last-child {
            border-bottom: none;
            margin-bottom: 0;
            padding-bottom: 0;
        }
        
        .label {
            font-weight: 600;
            color: #555;
        }
        
        .footer {
            background: #f1f5f9;
            padding: 20px;
            text-align: center;
            font-size: 14px;
            color: #666;
        }
        
        .button {
            display: inline-block;
            background: #4b6cb7;
            color: white;
            padding: 12px 25px;
            text-decoration: none;
            border-radius: 4px;
            margin-top: 15px;
            font-weight: 600;
            transition: background 0.3s;
        }
        
        .button:hover {
            background: #3a559d;
        }
        
        @media (max-width: 600px) {
            .container {
                border-radius: 0;
            }
            
            .content {
                padding: 20px;
            }
            
            .info-item {
                flex-direction: column;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>Ordem de Serviço Criada com Sucesso!</h1>
            <p>Sua solicitação foi registrada em nosso sistema</p>
        </div>
        
        <div class="content">
            <div class="success-message">
                <div class="success-icon">✓</div>
                <h2>Sua ordem de serviço foi criada com sucesso!</h2>
                <p>Em breve entraremos em contato para dar andamento ao seu serviço.</p>
            </div>
            
            <div class="info-box">
                <h3>Resumo da Ordem de Serviço</h3>
                
                <div class="info-item">
                    <span class="label">Número da OS:</span>
                    <span class="value">#202300789</span>
                </div>
                
                <div class="info-item">
                    <span class="label">Data de Criação:</span>
                    <span class="value">25/05/2023 - 14:30</span>
                </div>
                
                <div class="info-item">
                    <span class="label">Tipo de Serviço:</span>
                    <span class="value">Manutenção Preventiva</span>
                </div>
                
                <div class="info-item">
                    <span class="label">Status:</span>
                    <span class="value" style="color: #4b6cb7; font-weight: 600;">Aguardando aprovação</span>
                </div>
            </div>
            
            <div style="text-align: center;">
                <p>Você receberá atualizações por e-mail sobre o andamento do serviço.</p>
                <a href="#" class="button">Acompanhar Ordem de Serviço</a>
            </div>
        </div>
        
        <div class="footer">
            <p>Em caso de dúvidas, entre em contato conosco: contato@empresa.com | (11) 3456-7890</p>
            <p>© 2023 Nome da Empresa - Todos os direitos reservados</p>
        </div>
    </div>
</body>
</html>`),
  };

  email.send(emailContent)
  .then(() => {
    console.log('Email sent successfully');
  })
  .catch((error) => {
    console.error('Error sending email:', error);
  });

  res.status(200).send("Email sent");
});

app.get("/debug-sentry", function mainHandler(req, res) {
  throw new Error("My first Sentry error!");
});

Sentry.setupExpressErrorHandler(app);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
