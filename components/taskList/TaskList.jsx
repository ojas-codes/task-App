import { FlatList } from "react-native"
import { TaskCard } from "../taskCard/TaskCard"
import { styles } from "./TaskList.styles"

export const TaskList = ({ taskList, onDelete }) => {
    return (
        <FlatList
            style={styles.taskList}
            data={taskList}
            renderItem={({ item, index }) => {
                return (
                    <TaskCard
                        task={item}
                        onDelete={() => onDelete(index)}
                    />
                )
            }}
        />
    )
}