const express = require("express");
const notesRouter = express.Router();

// Exemple route GET
notesRouter.get("/", (req, res) => {
  res.json([
    { id: 1, content: "Première note", important: true },
    { id: 2, content: "Deuxième note", important: false },
  ]);
});

// Exemple route POST
notesRouter.post("/", (req, res) => {
  const body = req.body;

  if (!body.content) {
    return res.status(400).json({ error: "content manquant" });
  }

  const note = {
    id: Math.floor(Math.random() * 10000),
    content: body.content,
    important: body.important || false,
  };

  res.status(201).json(note);
});

module.exports = notesRouter;
