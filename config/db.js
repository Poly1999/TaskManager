import mongoose from 'mongoose';

const URI = 'mongodb+srv://Polina:newProject@lesson.4sqdc7d.mongodb.net/myDB';

mongoose
    .connect(URI)
    .then(() => {
        console.log('Connected to MongoDB');
    })
    .catch((e) => {
        console.error(e);
    });
