import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, Flag, Trash2, Plus } from "lucide-react";

export default function TodoApp() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("medium");

  const addTask = () => {
    if (!input.trim()) return;
    const newTask = {
      id: Date.now(),
      text: input,
      done: false,
      dueDate,
      priority,
    };
    setTasks([...tasks, newTask]);
    setInput("");
    setDueDate("");
    setPriority("medium");
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const sortedTasks = [...tasks].sort((a, b) => {
    const priorityOrder = { high: 1, medium: 2, low: 3 };
    if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    }
    if (a.dueDate && b.dueDate) {
      return new Date(a.dueDate) - new Date(b.dueDate);
    }
    return 0;
  });

  return (
    <div className="min-h-screen flex flex-col items-center p-6 bg-gradient-to-b from-blue-50 to-white">
      <h1 className="text-4xl font-bold mb-6">To‑Do Visuelle</h1>

      <Card className="w-full max-w-xl p-4 rounded-2xl shadow-lg mb-6">
        <CardContent className="flex flex-col gap-4">

          <Input
            placeholder="Nouvelle tâche..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />

          <div className="flex items-center gap-3">
            <Input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="w-1/2"
            />

            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="w-1/2 p-2 rounded-xl border"
            >
              <option value="high">⚠️ Important</option>
              <option value="medium">🔵 Normal</option>
              <option value="low">🟢 Peu important</option>
            </select>
          </div>

          <Button onClick={addTask} className="flex gap-1 items-center w-full">
            <Plus size={18} /> Ajouter
          </Button>
        </CardContent>
      </Card>

      <div className="w-full max-w-xl flex flex-col gap-3">
        {sortedTasks.map((task) => (
          <Card
            key={task.id}
            className={`shadow-md rounded-2xl border-l-8 ${
              task.priority === "high"
                ? "border-red-500"
                : task.priority === "medium"
                ? "border-blue-500"
                : "border-green-500"
            }`}
          >
            <CardContent className="flex justify-between items-center p-4">
              <div
                className={`flex flex-col cursor-pointer ${
                  task.done ? "line-through text-gray-400" : ""
                }`}
                onClick={() => toggleTask(task.id)}
              >
                <div className="flex items-center gap-2 text-lg">
                  <Flag
                    className={`${
                      task.priority === "high"
                        ? "text-red-500"
                        : task.priority === "medium"
                        ? "text-blue-500"
                        : "text-green-500"
                    }`}
                  />
                  {task.text}
                </div>
                {task.dueDate && (
                  <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                    <Calendar size={16} /> {task.dueDate}
                  </div>
                )}
              </div>

              <Trash2
                className="text-red-500 cursor-pointer"
                onClick={() => deleteTask(task.id)}
              />
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
