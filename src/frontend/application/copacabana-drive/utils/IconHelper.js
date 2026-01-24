export const iconAssets = {
    "house-fill": require("../assets/icons/house-door-fill.png"),
    "star-fill": require("../assets/icons/star-fill.png"),
    "clock-history": require("../assets/icons/clock-history.png"),
    "folder-open": require("../assets/icons/folder-fill.png"),
    "trash-fill": require("../assets/icons/trash-fill.png"),
    "people-fill": require("../assets/icons/people-fill.png")
}

export const getIcon = (name) => {
    return iconAssets[name];
};