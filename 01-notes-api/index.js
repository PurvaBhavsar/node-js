import express from "express";

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3002;

let notes = [];
let nextNoteId = 1;

function getNoteId(req, res) {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    res.status(400).json({
      success: false,
      message: "Note ID must be a positive integer",
    });
    return null;
  }

  return id;
}

app.get("/notes", (req, res) => {
  res.json({
    success: true,
    data: notes,
  });
});

app.post("/notes", (req, res) => {
  const { title, content } = req.body ?? {};

  if (
    typeof title !== "string" ||
    !title.trim() ||
    typeof content !== "string" ||
    !content.trim()
  ) {
    return res.status(400).json({
      success: false,
      message: "Title and content are required and must be non-empty strings",
    });
  }

  const newNote = {
    id: nextNoteId++,
    title: title.trim(),
    content: content.trim(),
  };

  notes.push(newNote);

  return res.status(201).json({
    success: true,
    message: "Note added successfully",
    data: newNote,
  });
});

app.get("/notes/:id", (req, res) => {
  const id = getNoteId(req, res);
  if (id === null) return;

  const note = notes.find((item) => item.id === id);

  if (!note) {
    return res.status(404).json({
      success: false,
      message: "Note not found",
    });
  }

  return res.json({
    success: true,
    data: note,
  });
});

app.put("/notes/:id", (req, res) => {
  const id = getNoteId(req, res);
  if (id === null) return;

  const note = notes.find((item) => item.id === id);

  if (!note) {
    return res.status(404).json({
      success: false,
      message: "Note not found",
    });
  }

  const { title, content } = req.body ?? {};
  const hasTitle = Object.hasOwn(req.body ?? {}, "title");
  const hasContent = Object.hasOwn(req.body ?? {}, "content");

  if (!hasTitle && !hasContent) {
    return res.status(400).json({
      success: false,
      message: "Provide at least a title or content to update",
    });
  }

  if (
    (hasTitle && (typeof title !== "string" || !title.trim())) ||
    (hasContent && (typeof content !== "string" || !content.trim()))
  ) {
    return res.status(400).json({
      success: false,
      message: "Updated title and content must be non-empty strings",
    });
  }

  if (hasTitle) note.title = title.trim();
  if (hasContent) note.content = content.trim();

  return res.json({
    success: true,
    message: "Note updated successfully",
    data: note,
  });
});

app.delete("/notes/:id", (req, res) => {
  const id = getNoteId(req, res);
  if (id === null) return;

  const noteIndex = notes.findIndex((item) => item.id === id);

  if (noteIndex === -1) {
    return res.status(404).json({
      success: false,
      message: "Note not found",
    });
  }

  const [deletedNote] = notes.splice(noteIndex, 1);

  return res.json({
    success: true,
    message: "Note deleted successfully",
    data: deletedNote,
  });
});

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
