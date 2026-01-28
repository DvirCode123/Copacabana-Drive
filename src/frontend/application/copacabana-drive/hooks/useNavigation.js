import { useState, useEffect } from "react";
import { useRouter, useLocalSearchParams } from "expo-router";
import { fileService } from "../services/fileService";
import folder from "../components/MainContent/Folder";

const iconAssets = {
    "house-fill": require("../assets/icons/house-door-fill.png"),
    "star-fill": require("../assets/icons/star-fill.png"),
    "clock-history": require("../assets/icons/clock-history.png"),
    "folder-open": require("../assets/icons/folder-fill.png"),
    "trash-fill": require("../assets/icons/trash-fill.png"),
    "people-fill": require("../assets/icons/people-fill.png")

}

export const useNavigation = (propFolderId) => {
    // Router from expo for navigation
    const router = useRouter();

    // Params from the url
    const parms = useLocalSearchParams();

    // Get the id and the name of the current folder from the url
    const currentFolderId = propFolderId || parms.folderId || "0";
    const currentFolderName = parms.folderName;

    // Use state to store the current folder id
    const [headerTitle, setHeaderTitle] = useState("My Drive");
    const [headerIcon, setHeaderIcon] = useState(iconAssets["house-fill"]);

    // Map for icons and titles based on the current folder id
    const specialMap = {
        "recent" : {name: "Recent", icon: "clock-history"},
        "shared" : {name: "Shared with me", icon: "people-fill"},
        "starred" : {name: "Starred", icon: "star-fill"},
        "trash" : {name: "Trash", icon: "trash-fill"}
    }

    /**
     * Update the header title and icon based on the current folder id.
     */
    useEffect(() => {
        const updateHeader = async () => {
            const path = currentFolderId;

            if (specialMap[path]) {
                setHeaderTitle(specialMap[path].name);
                const key = specialMap[path].icon;
                setHeaderIcon(iconAssets[key] || iconAssets["house-fill"]);
                return;
            }

            if (path === "0") {
                setHeaderTitle("My Drive");
                setHeaderIcon(iconAssets["house-fill"]);
                return;
            }

            let name = currentFolderName;
            if (!name) {
                const folderData = await fileService.getFile(path);
                name = folderData.fileName;
            }
            setHeaderTitle(name);
            setHeaderIcon(iconAssets["folder-open"] || iconAssets["house-fill"]);
        }

        updateHeader();
    }, [currentFolderId, currentFolderName] )

    /**
     * Navigates into a specific folder.
     * @param id - the folder id
     * @param name - the folder name
     */
    const enterFolder = (id, name) => {
        router.push({
            pathname: `/(tabs)/home/${id}`,
            params: {
                id: id,
                folderId: id,
                folderName: name
            }
        })
    }

    /**
     * Handles sidebar navigation (Recent, Starred, Trash, etc.).
     * @param filterType - the filter type (e.g., 'recent')
     */
    const filterFiles = (filterType) => {
        switch (filterType) {
            case 'recent':
                router.replace('/(tabs)/recent');
                break;
            case 'starred':
                router.replace('/(tabs)/starred');
                break;
            case 'trash':
                router.replace('/(tabs)/trash');
                break;
            case 'shared':
                router.replace('/(tabs)/shared');
                break
            default:
                router.replace('/(tabs)/home');
        }
    }

    const enterPerms=(fileId) => {
        console.log("nav:", fileId)
        router.push({
            pathname: `/share`,
            params: {
                fileId: fileId
            }
        })
    }


    const enterMoveFolder = (folderId, movingFileId, movingFileName, movingFileParentId) => {
        const pathname = (folderId === "0" || !folderId) ? "/move" : `/move/${folderId}`;

        router.push({
            pathname: pathname,
            params: {
                movingFileId,
                movingFileName,
                movingFileParentId
            }
        });
    }

    const exitFolder = () => {
        if (router.canGoBack()) {
            router.back();
        } else {
            router.dismiss();
        }
    };

    return {
        currentFolderId,
        headerTitle,
        headerIcon,
        enterFolder,
        filterFiles,
        setHeaderTitle,
        enterMoveFolder,
        exitFolder,
        enterPerms,
    }

}