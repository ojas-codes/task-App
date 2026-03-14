import { Pressable, Text, View } from "react-native"
import { styles } from "./TaskCard.styles"

export const TaskCard = ({ task, onDelete }) => {
    return (
        <View style={styles.cardWrapper}>
            <Text style={styles.taskTitle}>
                {task}
            </Text>

            <Pressable 
                onPress={onDelete}
                style={styles.deleteBtn}
            >
                <Text style={styles.deleteTask}>
                    Delete Task
                </Text>
            </Pressable>

        </View>
    )
}