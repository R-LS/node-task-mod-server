import { ObjectId } from 'mongodb';
import { getTaskCollection } from '../config/database.js';

// Helper function to transform MongoDB documents for client compatibility
function transformTaskDocument(doc) {
    if (!doc) return null;
    const task = { ...doc, id: doc._id.toString() };
    return task;
}

export async function getAllTasks(query) {
    const taskCollection = getTaskCollection();
    const tasks = await taskCollection.find(query).toArray();
    return tasks.map(transformTaskDocument);
}

export async function getTaskById(id) {
    const taskCollection = getTaskCollection();
    const objectId = new ObjectId(id);
    const task = await taskCollection.findOne({ _id: objectId });
    return transformTaskDocument(task);
}

export async function createTask(taskData) {
    const taskCollection = getTaskCollection();
    const task = {
        ...taskData,
        description: taskData.description || '',
        complete: taskData.complete || false,
        createdAt: new Date(),
        updatedAt: new Date()
    };
    const result = await taskCollection.insertOne(task);
    const insertedTask = await taskCollection.findOne({ _id: result.insertedId });
    return transformTaskDocument(insertedTask);
}

export async function updateTask(id, taskData) {
    const taskCollection = getTaskCollection();
    const objectId = new ObjectId(id);
    const updateDoc = {
        $set: {
            ...taskData,
            updatedAt: new Date()
        }
    };
    const result = await taskCollection.findOneAndUpdate(
        { _id: objectId },
        updateDoc,
        { returnDocument: 'after' }
    );
    return transformTaskDocument(result);
}

export async function deleteTask(id) {
    const taskCollection = getTaskCollection();
    const objectId = new ObjectId(id);
    const result = await taskCollection.deleteOne({ _id: objectId });
    return result.deletedCount > 0;
}
