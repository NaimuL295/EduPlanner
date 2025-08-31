import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import Swal from "sweetalert2";

const fetchTransactions = async () => {
  const { data } = await axios.get("/api/transactions");
  return data;
};

const Budget = () => {
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income");
  const queryClient = useQueryClient();

  // ✅ useQuery with error handling
  const {
    data: transactions = [],
    isPending,
    isError,
    error,
  } = useQuery({
    queryKey: ["transactions"],
    queryFn: fetchTransactions,
  });

  // ✅ Add mutation
  const addMutation = useMutation({
    mutationFn: (newTransaction) => axios.post("/api/transactions", newTransaction),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
      setAmount("");
      Swal.fire("Success!", "Transaction added", "success");
    },
    onError: (err) =>
      Swal.fire("Error!", err?.response?.data?.message || "Cannot add transaction", "error"),
  });

  // ✅ Delete mutation
  const deleteMutation = useMutation({
    mutationFn: (id) => axios.delete(`/api/transactions/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["transactions"] });
      Swal.fire("Deleted!", "Transaction deleted successfully", "success");
    },
    onError: (err) =>
      Swal.fire("Error!", err?.response?.data?.message || "Cannot delete transaction", "error"),
  });

  const handleAdd = () => {
    if (!amount) {
      Swal.fire("Warning!", "Please enter amount", "warning");
      return;
    }
    addMutation.mutate({ amount: parseFloat(amount), type });
  };

  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This will delete permanently!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) deleteMutation.mutate(id);
    });
  };

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = totalIncome - totalExpense;

  // ✅ Handle loading
  if (isPending) return <div>Loading...</div>;

  // ✅ Handle error
  if (isError) {
    return (
      <div className="p-4 text-red-600">
        ⚠️ Error fetching transactions: {error.message}
      </div>
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">💰 Budget Tracker</h1>

      <div className="flex gap-2 mb-4">
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="border p-2 rounded flex-1"
        />
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <button
          onClick={handleAdd}
          className="bg-green-600 text-white px-4 py-2 rounded"
          disabled={addMutation.isPending}
        >
          {addMutation.isPending ? "Adding..." : "Add"}
        </button>
      </div>

      <div className="mb-4">
        <p>Total Income: 💵 {totalIncome}</p>
        <p>Total Expense: 💸 {totalExpense}</p>
        <p className="font-bold">Balance: {balance}</p>
      </div>

      <ul className="list-disc pl-5">
        {transactions.map((t) => (
          <li key={t.id} className="flex justify-between items-center">
            {t.type === "income" ? "💵" : "💸"} {t.amount} ({t.type})
            <button
              onClick={() => handleDelete(t.id)}
              className="text-red-500 ml-4"
              disabled={deleteMutation.isPending}
            >
              {deleteMutation.isPending ? "Deleting..." : "Delete"}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Budget;
