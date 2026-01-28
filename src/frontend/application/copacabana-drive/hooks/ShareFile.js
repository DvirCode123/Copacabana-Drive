import { useState } from 'react';
import userService from '../services/userService';
import { permsService } from "../services/permService";



export const ShareFile = (fileId) => {

    fileId = fileId.fileId;
    const [sharedUsers, setSharedUsers] = useState([]);

        const openShare = async () => {
        try {
            console.log(fileId)
            let perms = await permsService.getFilePerms(fileId);
            if (perms && perms.error) {
                console.log(perms)
                console.log("Error loading permissions");
                setSharedUsers([]);
                return;
            }

            perms = perms.sort((a, b) => (a.role === 'OWNER' ? -1 : 1));

            let users = [];
            for (let i = 0; i < perms.length; i++) {
                const userData = await userService.getUser(perms[i].userId);
                users.push({ ...userData, permission: perms[i].role });
            }
            setSharedUsers(users);
        } catch (error) {
            console.error(error);
            console.log("Could not load shared users");
        }
    };


    const handleShare = async (userName) => {
        if (!userName.trim()) return;
        try {
            let user = await userService.getUserByUserName(userName);
            if (user && user.error) {
                console.log(user.error);
                return;
            }
            let add = await permsService.addPerm(fileId, user.id, "EDITOR");
            if (add && add.error) {
                console.log(add.error);
                return;
            }
            console.log(`Shared with ${userName}`);
            openShare();
        } catch (error) {
            console.log("Sharing failed");
        }
    };

    /**
     * Updates permission level for a user.
     */
    const handleUpdatePermission = async (userId, newPermission) => {
        try {
            let res = await permsService.patchPerm(fileId, userId, newPermission);
            if (res && res.error) {
                console.log(res.error);
                return;
            }
            console.log("Permission updated");
            setSharedUsers(prev => prev.map(user =>
                user.id === userId ? { ...user, permission: newPermission } : user
            ));
        } catch (error) {
            console.log("Update failed");
        }
    };

    /**
     * Removes a user from the shared list.
     */
    const handleDeletePermission = async (userId) => {
        try {
            let res = await permsService.deletePerm(fileId, userId);
            if (res && res.error) {
                console.log(res.error);
                return;
            }
            console.log("Permission deleted");
            setSharedUsers(prev => prev.filter(user => user.id !== userId));
        } catch (error) {
            console.log("Action failed");
        }
    };

    return {
        openShare,
        handleShare,
        handleUpdatePermission,
        handleDeletePermission,
        sharedUsers
    }

}
