import { createContext, useContext, useState, useEffect } from 'react';
import { useColorScheme } from "react-native";
import { THEME } from '../styles/Theme';

const ThemeContext = createContext()

export const ThemeProvider = ({ children }) => {
    const systemScheme = useColorScheme();
    const [isDarkMode, setIsDarkMode] = useState(systemScheme === 'dark');

    useEffect(() => {
        setIsDarkMode(systemScheme === 'dark');
    }, [systemScheme]);


    const toggleTheme = () => {
        setIsDarkMode(prev => !prev);
    };

    const theme = isDarkMode ? THEME.dark : THEME.light;

    return (
        <ThemeContext.Provider value={{ theme, isDarkMode, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export const useTheme = () => useContext(ThemeContext);