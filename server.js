import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import crypto from "node:crypto";

const app = express();

app.use(cors());
app.use(express.json());

await mongoose.connect(process.env.MONGO_URI);

const urlSchema = new mongoose.Schema({
    originalUrl: { type: String, required: true },
    shortUrl: { type: String, required: true, unique: true }
});

const Url = mongoose.model("Url", urlSchema);

app.post("/api/shorten", async (req, res) => {
    const { originalUrl } = req.body || {};

    if (!URL.canParse(originalUrl) || !/^https?:\/\//i.test(originalUrl)) {
        return res.status(400).json({ message: "Informe um link válido." });
    }

    try {
        const shortUrl = crypto.randomBytes(5).toString("base64url");
        await Url.create({ originalUrl, shortUrl });
        return res.status(201).json({ originalUrl, shortUrl });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Erro ao salvar o link." });
    }
});

app.get("/:shortUrl", async (req, res) => {
    try {
        const url = await Url.findOne({ shortUrl: req.params.shortUrl });
        if (!url) return res.status(404).json({ message: "URL not found" });
        return res.redirect(url.originalUrl);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Erro ao buscar o link." });
    }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Servidor na porta ${port}`));