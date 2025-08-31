import React, { useState } from "react";
import DatePicker from "react-datepicker";
import { format } from "date-fns";
import Swal from "sweetalert2";
import axios from "axios";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import "react-datepicker/dist/react-datepicker.css";

const Schedule = () => {
  const [subject, setSubject] = useState("");
  const [dateTime, setDateTime] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const queryClient = useQueryClient();

  const subjectColors = {
    Math: "bg-red-200",
    English: "bg-green-200",
    Science: "bg-blue-200",
    History: "bg-yellow-200",
    Default: "bg-gray-200",
  };

  // Fetch classes
  const { data: classes = [], isLoading } = useQuery({
    queryKey: ["classes"],
    queryFn: async () => {
      const res = await axios.get("http://localhost:5000/api/classes");
      return res.data;
    },
  });

  // Add / Update mutation
  const mutation = useMutation({
    mutationFn: async (classData) => {
      if (editingId) {
        const res = await axios.put(
          `http://localhost:5000/api/classes/${editingId}`,
          classData
        );
        return res.data;
      } else {
        const res = await axios.post("http://localhost:5000/api/classes", classData);
        return res.data;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["classes"] });
      resetForm();
      Swal.fire({
        icon: "success",
        title: editingId ? "Updated!" : "Added!",
        text: editingId
          ? `${subject} class updated successfully 🎉`
          : `${subject} class added successfully 🎉`,
        timer: 2000,
        showConfirmButton: false,
      });
    },
  });

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      await axios.delete(`http://localhost:5000/api/classes/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["classes"] });
      Swal.fire("Deleted!", "Class has been deleted.", "success");
    },
  });

  const resetForm = () => {
    setSubject("");
    setDateTime(null);
    setEditingId(null);
  };

  const handleAddOrUpdate = () => {
    if (!subject || !dateTime) {
      Swal.fire({
        icon: "warning",
        title: "Missing Fields",
        text: "⚠️ Please fill all fields",
      });
      return;
    }

    const formattedDateTime = format(dateTime, "EEEE, MMM d yyyy, hh:mm a");
    mutation.mutate({ subject, dateTime: formattedDateTime });
  };

  const handleEdit = (cls) => {
    setSubject(cls.subject);
    setDateTime(new Date(cls.dateTime));
    setEditingId(cls.id);
  };

  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        deleteMutation.mutate(id);
      }
    });
  };

  if (isLoading) return <p>Loading classes...</p>;

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">📅 Class Schedule</h1>

      <div className="space-y-2 mb-4">
        <input
          type="text"
          placeholder="Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="border p-2 rounded w-full"
        />

        <DatePicker
          selected={dateTime}
          onChange={(date) => setDateTime(date)}
          showTimeSelect
          dateFormat="Pp"
          placeholderText="Pick Date & Time"
          className="border p-2 rounded w-full"
        />

        <button
          onClick={handleAddOrUpdate}
          className="bg-blue-600 text-white px-4 py-2 rounded w-full"
        >
          {editingId ? "Update Class" : "Add Class"}
        </button>
      </div>

      <ul className="list-none space-y-2">
        {classes.map((cls) => {
          const colorClass = subjectColors[cls.subject] || subjectColors.Default;
          return (
            <li
              key={cls.id}
              className={`flex justify-between items-center p-2 rounded ${colorClass}`}
            >
              <span>
                {cls.subject} - {cls.dateTime}
              </span>
              <div className="space-x-2">
                <button
                  onClick={() => handleEdit(cls)}
                  className="bg-yellow-400 px-2 py-1 rounded"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(cls.id)}
                  className="bg-red-500 text-white px-2 py-1 rounded"
                >
                  Delete
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Schedule;
