import User from '../models/UserSchema.js'

async function getUsers(request, response) {
    const users = await User.find()
    return response.status(200).json(users)
}

async function createUser(request, response) {
    const user = request.body
    const newUser = await User.create(user)
    return response.status(201).json(newUser)
}

async function deleteUser(request, response) {
    try {
        const { id } = request.params
        const deleteUser = await User.findByIdAndDelete(id)

        if (!deleteUser) {
            return response.status(404).json({ message: 'Usuário não encontrado' })
        }

        return response.status(200).json({ message: 'Usuário deletado com sucesso!' })
    }

    catch (error) {
        return response.status(500).json({ error: 'Erro ao deletar o usuário' })
    }
}

async function updateUser(request, response) {
    try {
        const { id } = request.params
         const { _id, ...data } = request.body

        const updatedUser = await User.findByIdAndUpdate(
            id,
            data,
            { new: true }
        )

        if (!updatedUser) {
            return response.status(404).json({ message: 'Usuário não encontrado '})
        }

        return response.status(200).json({
            message: 'Usuário atualizado com sucesso!',
            user: updatedUser
        })
    }

    catch (error) {
        return response.status(500).json({ error: 'Erro ao atualizar o usuário' })
    }
}

async function patchUser(request, response) {
    try {
        const { id } = request.params
        const updates = request.body
        
        const updatedUser = await User.findByIdAndUpdate(
            id,
            { $set: updates},
            { new: true, runValidators: true}
        )

        if (!updatedUser) {
            return response.status(404).json({ message: 'Usuário não encontrado'})
        }

        return response.status(200).json({ 
        message: 'Usuário atualizado parcialmente!',
        user: updatedUser
        })
    }

    catch (error) {
        return response.send(500).json({ message: 'Erro ao atualizar parcialmente o usuário'})
    }
}

export { getUsers, createUser, deleteUser, updateUser, patchUser }