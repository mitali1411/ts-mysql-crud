import type {Request, Response} from 'express';
const userModel = require('../model/userModel');

// Create 
const createUser = async (req: Request, res: Response) => {
    try {
        const {name, email} = req.body;
        const result = await userModel.createUser({name, email});
        res.status(201).json({message: "User Created", result});
    } catch (error) {
        res.status(500).json({error});
    }
};

// Read
const getAllUsers = async(req: Request, res: Response) => {
    try {
        const users = await userModel.getAllUsers();
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({error});
    };
};

// Get Single User
const getUser = async(req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);
        const user = await userModel.getUser(id);

        if(user.length === 0){
            return res.status(404).json({message: 'User Not Found'})
        } 
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({error: String(error)});
    }
};

// Update User
const updateUser = async(req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);
        const {name, email} = req.body;

        const result = await userModel.updateUser(id, {name, email});
        res.status(200).json({message: 'User Updated', result});
    } catch (error) {
        res.status(500).json({error: String(error)})
    }
}

// Delete User
const deleteUser = async(req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);
        await userModel.deleteUser(id);
        res.status(200).json({message: "User Removed"})
    } catch (error) {
        res.status(500).json({error});
    }
};



module.exports = {createUser, getAllUsers, getUser, updateUser, deleteUser}