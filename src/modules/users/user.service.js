import userRepository from "../../data/user/user.repository.js";
import { UnAuthorizedError } from '../../common/errors/index.js';
export const updateProfile = (id, user) => {
    if (!id) {
        throw new UnAuthorizedError("UnAuthorized", 401);
    }

    const update = userRepository.updateUser(id, user)
    return update
}