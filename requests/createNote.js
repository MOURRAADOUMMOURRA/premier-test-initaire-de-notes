const Note = require("../../models/note");

const createNote = async (data) => {
  const note = new Note({
    title: data.title,
    author: data.author,
    url: data.url,
    likes: data.likes || 0,
  });
  return await note.save();
};

module.exports = createNote;
