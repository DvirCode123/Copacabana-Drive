import { useState } from 'react';
import userService from '../services/userService';
import { permsService } from "../services/permService";
import { useToast } from '../hooks/ToastContext';

export const ShareFile = (fileId) => {
    const [loading, setLoading] = useState(false);
    fileId = fileId.fileId;
    const [sharedUsers, setSharedUsers] = useState([]);
    const { showToast } = useToast();

    const openShare = async () => {
        setLoading(true);
        try {

            let perms = await permsService.getFilePerms(fileId);
            if (perms && perms.error) {
                showToast(perms.error, "error");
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
            showToast("Failed to load shared users", "error");
        } finally {
            setLoading(false);
        }
    };


    const handleShare = async (userName) => {
        setLoading(true);
        if (!userName.trim()) return;
        try {
            let user = await userService.getUserByUserName(userName);
            if (user && user.error) {
                showToast(user.error, "error");
                return;
            }
            let add = await permsService.addPerm(fileId, user.id, "EDITOR");
            if (add && add.error) {
                showToast(add.error, "error");
                return;
            }
            showToast("User added to shared list", "success");
            openShare();
        } catch (error) {
            showToast("Failed to add user to shared list", "error");
        } finally {
            setLoading(false);
        }
    };

    /**
     * Updates permission level for a user.
     */
    const handleUpdatePermission = async (userId, newPermission) => {
        setLoading(true);
        try {
            let res = await permsService.patchPerm(fileId, userId, newPermission);
            if (res && res.error) {
                showToast(res.error, "error");
                return;
            }
            showToast("Permission updated", "success");
            setSharedUsers(prev => prev.map(user =>
                user.id === userId ? { ...user, permission: newPermission } : user
            ));
        } catch (error) {
            showToast("Failed to update permission", "error");
        } finally {
            setLoading(false);
        }
    };

    /**
     * Removes a user from the shared list.
     */
    const handleDeletePermission = async (userId) => {
        setLoading(true);

        try {
            let res = await permsService.deletePerm(fileId, userId);
            if (res && res.error) {
                showToast(res.error, "error");
                return;
            }
            showToast("User removed from shared list", "success");
            setSharedUsers(prev => prev.filter(user => user.id !== userId));
        } catch (error) {
            showToast("Failed to remove user from shared list", "error");
        } finally {
            setLoading(false);
        }
    };

    return {
        openShare,
        handleShare,
        handleUpdatePermission,
        handleDeletePermission,
        sharedUsers,
        loading
    }

}