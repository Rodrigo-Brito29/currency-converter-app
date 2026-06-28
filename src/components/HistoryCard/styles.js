import { StyleSheet } from "react-native";
import { colors } from "../../styles/colors";

export const styles = StyleSheet.create({

    container: {

        backgroundColor: colors.cardBackground,

        borderRadius: 16,

        padding: 18,

        marginBottom: 16,

    },

    header: {

        flexDirection: "row",

        justifyContent: "space-between",

        marginBottom: 12,

    },

    date: {

        color: colors.textSecundary,

        fontSize: 12,

    },

    title: {

        color: colors.text,

        fontSize: 18,

        fontWeight: "bold",

        marginBottom: 10,

    },

    amount: {

        color: colors.primary,

        fontSize: 24,

        fontWeight: "bold",

        marginBottom: 8,

    },

    rate: {

        color: colors.textSecundary,

        fontSize: 13,

    },

    actions: {

        marginTop: 18,

        flexDirection: "row",

        justifyContent: "space-between",

        alignItems: "center",

    },

    reuseButton: {

        flexDirection: "row",

        alignItems: "center",

        backgroundColor: "#dbeafe",

        paddingHorizontal: 14,

        paddingVertical: 8,

        borderRadius: 8,

    },

    reuseText: {

        marginLeft: 6,

        color: "#2563eb",

        fontWeight: "600",

    },

    deleteButton: {

        padding: 8,

    },

});