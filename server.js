const express = require("express");

const cors = require("cors");

const nodemailer = require("nodemailer");

const app = express();

// Middleware
app.use(cors());

app.use(express.json());

// ===========================
// EMAIL API
// ===========================

app.post("/send-email", async (req, res) => {

    const { name, email, message } = req.body;

    try {

        const transporter =
            nodemailer.createTransport({

                service: "gmail",

                auth: {

                    user: "your-email@gmail.com",

                    pass: "your-app-password"
                }
            });

        await transporter.sendMail({

            from: email,

            to: "your-email@gmail.com",

            subject:
                `Portfolio Message from ${name}`,

            text: `
                Name: ${name}
                Email: ${email}
                Message: ${message}
            `
        });

        res.status(200).json({

            success: true,

            message:
                "Message sent successfully!"
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({

            success: false,

            message:
                "Failed to send email."
        });
    }
});

// ===========================
// SERVER
// ===========================

app.listen(5000, () => {

    console.log(
        "Server running on port 5000"
    );
});