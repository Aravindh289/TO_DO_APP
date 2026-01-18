import Note from '../models/Note.js';


export async function getAllNotes(req,res)
{
    try
    {
        const notes = await Note.find().sort({ createdAt: -1 });//for reversing the output as per created order
        res.status(200).json(notes);
    }
    catch(error)
    {
        console.log("Error retrieving notes:", error);
        res.status(500).json({"message":"Error retrieving notes"});
    }
};

export async function getNotesById(req,res)
{
    try{
        const {id}  = req.params;
        const getNote = await Note.findById(id);
        if (!getNote) {
            return res.status(404).json({ message: "Note not found" });
        }
        res.status(200).json(getNote);
    }
    catch(error)
    {
        console.log("Error updating note:", error);
        res.status(500).json({"message":"Error in updating note"});
    }
}

export async function createNote(req,res)
{
    try
    {
        const { title, content } = req.body;
        const newNote = new Note({ title, content });
        const savedNode = await newNote.save();
        res.status(201).json(savedNode);
    }
    catch(error)
    {
        console.log("Error creating note:", error);
        res.status(500).json({"message":"Error creating note"});
    }
}

export async function updateNote(req,res)
{
    try{
        const {id}  = req.params;
        const { title, content } = req.body;
        const updatedNote = await Note.findByIdAndUpdate(id , { title, content }, { new: true });
        res.status(200).json(updatedNote);
    }
    catch(error)
    {
        console.log("Error updating note:", error);
        res.status(500).json({"message":"Error in updating note"});
    }
}

export async function deleteNote(req,res)
{
    try{
        const {id} = req.params;
        const deletedNote = await Note.findByIdAndDelete(id);
        if (!deletedNote) 
        {
            return res.status(404).json({ message: "Note not found" });
        }
        res.status(200).json({"message":"Note deleted successfully"});
    }
    catch(error)
    {
        console.log("Error deleting note:", error);
        res.status(500).json({"message":"Error in deleting note"});
    }
}

//A file can only have one export default, because “default” means the main thing exported from that file.