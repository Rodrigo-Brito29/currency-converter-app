import { StyleSheet } from "react-native";
import { colors } from "../../styles/colors";


export const styles = StyleSheet.create({
    container: {
        backgroundColor: colors.cardBackground,
        borderRadius: 16,
        padding: 24,
    },
    label: {
        color: colors.textSecundary,
        marginBottom: 8,
        fontSize: 14
    },
    amount: {
        fontSize: 24,
        fontWeight: 'bold',
        color: colors.text,
        marginBottom: 18
    },
    rate: {
        color: colors.textSecundary,
        fontSize: 14
    }
})