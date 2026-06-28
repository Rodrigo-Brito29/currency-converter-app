import { View, Text, TouchableOpacity } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { styles } from "./styles";

export function HistoryCard({
    item,
    onDelete,
    onReuse,
}) {
    const date = new Date(item.date);

    const formattedDate = date.toLocaleDateString("pt-BR");

    const formattedTime = date.toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit",
    });

    return (

        <View style={styles.container}>

            <View style={styles.header}>

                <Text style={styles.date}>
                    📅 {formattedDate}
                </Text>

                <Text style={styles.date}>
                    🕒 {formattedTime}
                </Text>

            </View>

            <Text style={styles.title}>
                {item.amount} {item.from} → {item.to}
            </Text>

            <Text style={styles.amount}>
                {item.result}
            </Text>

            <Text style={styles.rate}>
                Taxa: 1 {item.from} = {item.exchangeRate.toFixed(4)} {item.to}
            </Text>

            <View style={styles.actions}>

                <TouchableOpacity
                    style={styles.reuseButton}
                    onPress={() => onReuse(item)}
                >

                    <MaterialIcons
                        name="autorenew"
                        size={20}
                        color="#2563eb"
                    />

                    <Text style={styles.reuseText}>
                        Atualizar
                    </Text>

                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={() => onDelete(item)}
                >

                    <MaterialIcons
                        name="delete"
                        size={22}
                        color='#94a3b8'
                    />

                </TouchableOpacity>

            </View>

        </View>

    );

}