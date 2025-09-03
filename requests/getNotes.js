const Note = require('../../models/note') // ../../ pour remonter vers models

const getNotes = async () => {
  return await Note.find({})
}

module.exports = getNotes
