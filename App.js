import { View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { Header } from "./components/header/Header";
import { TaskForm } from "./components/taskForm/TaskForm";
import { useState } from "react";
import { TaskList } from "./components/taskList/TaskList";

export default function App() {
  const [taskList, setTaskList] = useState([]);

  const addTask = (task) => {
    setTaskList([...taskList, task]);
  };

  const deleteTask = (index) => {
    const updatedList = taskList.filter((_, i) => i !== index);
    setTaskList(updatedList);
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <View>
          <Header />
        </View>

        <View>
          <TaskForm onAdd={addTask} />
        </View>

        <View>
          <TaskList taskList={taskList} onDelete={deleteTask} />
        </View>

      </SafeAreaView>
    </SafeAreaProvider>
  );
}