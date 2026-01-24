import React, { useState } from "react";
import {
  View,
  Text,
  Pressable,
  Modal,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, } from "../styles/Theme.js";
import styles from "./FilterBar.styles.js";

const FilterBar = ({ filterType, setFilterType, sortOption, setSortOption }) => {
  const [filterVisible, setFilterVisible] = useState(false);
  const [sortVisible, setSortVisible] = useState(false);

  const getFilterLabel =()=> {
    switch (filterType) {
      case "image":
        return "Images";
      case "text":
        return "Text Files";
      default:
        return "All Types";
    }
  };

  const isFilterActive = filterType !== "all";
  const isSortActive = sortOption !== "name-asc";

  const FilterItem = ({ label, active, onPress }) => (
    <Pressable
      style={[
        styles.dropdownItem,
        active && styles.dropdownItemActive,
      ]}
      onPress={onPress}
    >
      <Text style={[styles.dropdownText, active && styles.activeText]}>
        {label}
      </Text>
      {active && (
        <Ionicons name="checkmark" size={18} color={COLORS.primary} />
      )}
    </Pressable>
  );

  return (
    <View style={styles.container}>
      {/* filter button */}
      <Pressable style={[
          styles.button,
          isFilterActive && styles.activeButton,
        ]}
        onPress={() => setFilterVisible(true)}
      >
        <Ionicons
          name={filterType === "all" ? "funnel-outline" : "funnel"}
          size={16}
          color={COLORS.title}
        />
        <Text style={styles.buttonText}>{getFilterLabel()}</Text>
      </Pressable>

      {/* sort button */}
      <Pressable
        style={[
          styles.button,
          isSortActive && styles.activeButton,
        ]}
        onPress={()=> setSortVisible(true)}
      >
        <Ionicons name="swap-vertical" size={16} color={COLORS.title} />
        <Text style={styles.buttonText}>Sort</Text>
      </Pressable>

      {/* filter */}
      <Modal transparent animationType="fade" visible={filterVisible}>
        <Pressable
          style={styles.overlay}
          onPress={() => setFilterVisible(false)}
        >
          <View style={styles.dropdown}>
            <FilterItem
              label="All Types"
              active={filterType === "all"}
              onPress={() => {
                setFilterType("all");
                setFilterVisible(false);
              }}
            />
            <FilterItem
              label="Images"
              active={filterType === "image"}
              onPress={() => {
                setFilterType("image");
                setFilterVisible(false);
              }}
            />
            <FilterItem
              label="Text Files"
              active={filterType === "text"}
              onPress={() => {
                setFilterType("text");
                setFilterVisible(false);
              }}
            />
          </View>
        </Pressable>
      </Modal>

      {/* sorting */}
      <Modal transparent animationType="fade" visible={sortVisible}>
        <Pressable
          style={styles.overlay}
          onPress={() =>setSortVisible(false)}
        >
          <View style={styles.dropdown}>
            <Text style={styles.header}>BY NAME</Text>
            <FilterItem
              label="Name (A–Z)"
              active={sortOption === "name-asc"}
              onPress={() => {
                setSortOption("name-asc");
                setSortVisible(false);
              }}
            />
            <FilterItem
              label="Name (Z–A)"
              active={sortOption === "name-desc"}
              onPress={() => {
                setSortOption("name-desc");
                setSortVisible(false);
              }}
            />

            <View style={styles.divider} />
            <Text style={styles.header}>BY DATE</Text>
            <FilterItem
              label="Newest First"
              active={sortOption === "date-desc"}
              onPress={() => {
                setSortOption("date-desc");
                setSortVisible(false);
              }}
            />
            <FilterItem
              label="Oldest First"
              active={sortOption === "date-asc"}
              onPress={() => {
                setSortOption("date-asc");
                setSortVisible(false);
              }}
            />
          </View>
        </Pressable>
      </Modal>
    </View>
  );
};

export default FilterBar;
