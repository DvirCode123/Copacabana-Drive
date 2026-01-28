import { useState, useMemo } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    Modal,
    Image,
    StyleSheet,
    Pressable
} from "react-native";
import { useTheme } from "../../hooks/ThemeContext";
import { getStyles } from "../../styles/FilterBar.styles";
import { getIcon } from "../../utils/IconHelper";

const FilterBar = ({ filterType, setFilterType, sortOption, setSortOption, viewMode, setViewMode }) => {
    const { theme } = useTheme();
    const styles = useMemo(() => getStyles(theme), [theme]);

    const [filterVisible, setFilterVisible] = useState(false);
    const [sortVisible, setSortVisible] = useState(false);

    const getFilterLabel = () => {
        switch (filterType) {
            case "image": return "Images";
            case "text": return "Text Files";
            default: return "All Types";
        }
    };


    const FilterItem = ({ label, active, onPress }) => (
        <TouchableOpacity
            style={[styles.dropdownItem, active && styles.dropdownItemActive]}
            onPress={onPress}
        >
            <Text style={[styles.dropdownText, active && styles.activeText]}>{label}</Text>
            {active && (
                <Image source={getIcon("check")} style={{width: 16, height: 16, tintColor: theme.primary}} />
            )}
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <View style={styles.leftGroup}>
            <TouchableOpacity
                style={[styles.button, filterType !== "all" && styles.activeButton]}
                onPress={() => setFilterVisible(true)}
            >
                <Image
                    source={filterType === "all" ? getIcon("funnel") : getIcon("funnel-fill")}
                    style={[styles.icon, { tintColor: theme.title }]}
                />
                <Text style={styles.buttonText}>{getFilterLabel()}</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={[styles.button, sortOption !== "name-asc" && styles.activeButton]}
                onPress={() => setSortVisible(true)}
            >
                <Image
                    source={getIcon("arrow-up-down")}
                    style={[styles.icon, { tintColor: theme.title }]}
                />
                <Text style={styles.buttonText}>Sort</Text>
            </TouchableOpacity>
            </View>

            <TouchableOpacity
                style={[styles.button, styles.iconOnlyButton]}
                onPress={() => setViewMode(viewMode === 'grid' ? 'list' : 'grid')}
            >
                <Image
                    source={viewMode === 'grid' ? getIcon("list") : getIcon("grid")}
                    style={[styles.icon, { tintColor: theme.title }]}
                />
            </TouchableOpacity>

            <Modal transparent animationType="fade" visible={filterVisible} onRequestClose={() => setFilterVisible(false)} statusBarTranslucent={true}>
                <Pressable style={styles.overlay} onPress={() => setFilterVisible(false)}>
                    <View style={styles.dropdown}>
                        <Text style={styles.header}>FILTER BY TYPE</Text>
                        <FilterItem label="All Types" active={filterType === "all"} onPress={() => { setFilterType("all"); setFilterVisible(false); }} />
                        <FilterItem label="Images" active={filterType === "image"} onPress={() => { setFilterType("image"); setFilterVisible(false); }} />
                        <FilterItem label="Text Files" active={filterType === "text"} onPress={() => { setFilterType("text"); setFilterVisible(false); }} />
                    </View>
                </Pressable>
            </Modal>

            <Modal transparent animationType="fade" visible={sortVisible} onRequestClose={() => setSortVisible(false)} statusBarTranslucent={true}>
                <Pressable style={styles.overlay} onPress={() => setSortVisible(false)}>
                    <View style={styles.dropdown}>
                        <Text style={styles.header}>BY NAME</Text>
                        <FilterItem label="Name (A–Z)" active={sortOption === "name-asc"} onPress={() => { setSortOption("name-asc"); setSortVisible(false); }} />
                        <FilterItem label="Name (Z–A)" active={sortOption === "name-desc"} onPress={() => { setSortOption("name-desc"); setSortVisible(false); }} />

                        <View style={styles.divider} />

                        <Text style={styles.header}>BY DATE</Text>
                        <FilterItem label="Newest First" active={sortOption === "date-desc"} onPress={() => { setSortOption("date-desc"); setSortVisible(false); }} />
                        <FilterItem label="Oldest First" active={sortOption === "date-asc"} onPress={() => { setSortOption("date-asc"); setSortVisible(false); }} />
                    </View>
                </Pressable>
            </Modal>
        </View>
    )
}

export default FilterBar;