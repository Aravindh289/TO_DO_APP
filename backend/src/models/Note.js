import mongoose from 'mongoose';

const noteSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true  
    },
    content: {
        type: String,
        required: true  
    }
},
    { timestamps: true},
);

// Schema = Structure / Blueprint
// Model = Working object created from that blueprint

const Note = mongoose.model('Note', noteSchema);

export default Note;