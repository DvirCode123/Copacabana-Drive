export const iconAssets = {
    "house-fill": require("../assets/icons/house-door-fill.png"),
    "folder-fill": require("../assets/icons/folder-fill.png"),
    "star": require("../assets/icons/star.png"),
    "star-fill": require("../assets/icons/star-fill.png"),
    "clock-history": require("../assets/icons/clock-history.png"),
    "folder-open": require("../assets/icons/folder-fill.png"),
    "trash-fill": require("../assets/icons/trash-fill.png"),
    "people-fill": require("../assets/icons/people-fill.png"),
    "folder-symlink": require("../assets/icons/folder-symlink.png"),
    "input-cursor": require("../assets/icons/input-cursor.png"),
    "person-fill-add": require("../assets/icons/person-fill-add.png"),
    "three-dots": require("../assets/icons/three-dots.png"),
    "file-generic": require("../assets/icons/file-earmark-fill.png"),
    "download": require("../assets/icons/download.png"),
    "pencil-fill": require("../assets/icons/pencil-fill.png"),
    "arrow-counterclockwise": require("../assets/icons/arrow-counterclockwise.png"),
    "plus": require("../assets/icons/plus-lg.png"),
    "folder-add": require("../assets/icons/folder-plus.png"),
    "file-add": require("../assets/icons/file-earmark-plus.png"),
    "upload": require("../assets/icons/upload.png"),
    "arrow-back": require("../assets/icons/arrow-left-circle.png"),
    "close": require("../assets/icons/x-circle-fill.png"),
    "funnel": require("../assets/icons/funnel.png"),
    "funnel-fill": require("../assets/icons/funnel-fill.png"),
    "arrow-up-down": require("../assets/icons/arrow-down-up.png"),
    "grid": require("../assets/icons/grid-fill.png"),
    "list": require("../assets/icons/list-ul.png"),
}

export const getIcon = (name) => {
    return iconAssets[name];
};