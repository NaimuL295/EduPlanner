import React, { useState } from "react";
import Swal from "sweetalert2";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import axios from "axios";
const StudyPlanner = () => {
  const [goal, setGoal] = useState("");
  const [tasks, setTasks] = useState([]);

  const [task, setTask] = useState({
    subject: "",
    priority: "Medium",
    deadline: null,
    notes: "",
  });



const addTask = async (e) => {
  e.preventDefault();

  if (!task.subject || !task.deadline || !goal) {
    Swal.fire("Missing Data", "Please fill goal, subject and deadline!", "warning");
    return;
  }
console.log(  goal,
      task.subject,
      task.priority,
      task.deadline,
       task.notes);

  try {
    const res = await axios.post("http://localhost:5000/api/tasks", {
      goal,
      subject: task.subject,
      priority: task.priority,
      deadline: task.deadline,
      notes: task.notes
    });

    if (res.status === 201) {
      Swal.fire("Success!", "Task saved to database!", "success");
      setTasks([...tasks, res.data]); 
      setTask({ subject: "", priority: "Medium", deadline: null, notes: "" });
    }
  } catch (err) {
    Swal.fire("Error!", "Failed to save task to database", "error",err);
  }
};


  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">📘 Study Planner</h1>

      {/* Goal Input */}
      <div className="mb-6">
        <label className="block mb-2 font-semibold">🎯 Goal</label>
        <input
          type="text"
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          className="w-full p-2 border rounded"
          placeholder="Enter your big goal (e.g., Learn Web Development)"
        />
      </div>

      {/* Task Form */}
      <form onSubmit={addTask} className="bg-white p-4 rounded shadow-md mb-6">
        <h2 className="text-xl font-semibold mb-4">➕ Add Task</h2>

        <div className="mb-3">
          <label className="block mb-1">Subject / Topic *</label>
          <input
            type="text"
            value={task.subject}
            onChange={(e) => setTask({ ...task, subject: e.target.value })}
            className="w-full p-2 border rounded"
            placeholder="e.g., JavaScript Basics"
          />
        </div>

        <div className="mb-3">
          <label className="block mb-1">Priority</label>
          <select
            value={task.priority}
            onChange={(e) => setTask({ ...task, priority: e.target.value })}
            className="w-full p-2 border rounded"
          >
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
        </div>

        <div className="mb-3">
          <label className="block mb-1">Deadline *</label>
          <DatePicker
            selected={task.deadline}
            onChange={(date) => setTask({ ...task, deadline: date })}
            showTimeSelect
            dateFormat="Pp"
            className="w-full p-2 border rounded"
          />
        </div>

        <div className="mb-3">
          <label className="block mb-1">Notes</label>
          <textarea
            value={task.notes}
            onChange={(e) => setTask({ ...task, notes: e.target.value })}
            className="w-full p-2 border rounded"
          ></textarea>
        </div>

        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Add Task
        </button>
      </form>

      {/* Task List */}
      <h2 className="text-2xl font-bold mb-4">📋 Tasks for Goal: {goal || "—"}</h2>
      <ul>
        {tasks.map((t) => (
          <li
            key={t.id}
            className={`p-3 mb-2 rounded shadow flex justify-between items-center ${
              t.priority === "High"
                ? "bg-red-100 border-l-4 border-red-500"
                : t.priority === "Medium"
                ? "bg-yellow-100 border-l-4 border-yellow-500"
                : "bg-green-100 border-l-4 border-green-500"
            }`}
          >
            <div>
              <p className="font-semibold">{t.subject}</p>
              <p className="text-sm text-gray-600">
                {t.priority} • Deadline:{" "}
                {t.deadline?.toLocaleString("en-GB", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
              {t.notes && <p className="text-gray-700 text-sm">📝 {t.notes}</p>}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StudyPlanner;   

