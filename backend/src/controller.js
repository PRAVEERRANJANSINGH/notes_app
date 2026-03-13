import Note from "./Note.model.js";

export async function getNotesById (req, res) {
  try {
    const note = await Note.findById(req.params.id);
    if(!note) {
      return res.status(404).send("Note not found");
    }
    res.status(200).json(note);
    console.log("Note fetched successfully");
  } catch (error) {
    res.status(500).send("Error fetching note");
  }
};

export async function getNotes(req, res) {
  try {
    const notes = await Note.find().sort({ createdAt: -1 });

    console.log("Notes fetched successfully");

    res.status(200).json(notes);
  } catch (error) {
    console.error("ERROR FETCHING NOTES:", error);

    res.status(500).json({
      message: "Error fetching notes",
      error: error.message
    });
  }
}

export async function createNote (req, res) {
 try{
  const { title, content } = req.body;
  const newNote = new Note({ title, content });
  await newNote.save();
  res.status(201).json(newNote);
  console.log("Note created successfully");
 } catch (error) {
  res.status(500).send("Error creating note");
 }
};      

export async function updateNote (req, res) {
  try {
    const { title, content } = req.body;
    const updatedNote = await Note.findByIdAndUpdate(
      req.params.id,
      { title, content },
      { new: true }// This option returns the updated document instead of the original one
      //so eventually we can send the updated note back in the response and if we don't use this option, it will return the original note before the update, which is not what we want in this case.
    );
    if(!updatedNote) {
      return res.status(404).send("Note not found");
    }
    res.status(200).json(updatedNote);
    console.log("Note updated successfully");
  } catch (error) {
    res.status(500).send("Error updating note");
  }
};

export async function deleteNote (req, res) {
  try {
    await Note.findByIdAndDelete(req.params.id);
    res.status(200).send(`Note with id ${req.params.id} deleted`);
    console.log("Note deleted successfully");
  } catch (error) {
    res.status(500).send("Error deleting note");
  }
};