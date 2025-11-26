// src/App.jsx
import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useSubmissions } from "./hooks/useSubmissions";
import SubmissionForm from "./components/SubmissionForm";
import SubmissionList from "./components/SubmissionList";
import ConfirmModal from "./components/ConfirmModal";

export default function App() {
  const { submissions, loading, error, create, update, remove } =
    useSubmissions();
  const [editing, setEditing] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState({
    isOpen: false,
    id: null,
  });

  async function handleCreate(form) {
    try {
      await create(form);
      toast.success("Submission created successfully!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to create submission");
    }
  }

  function handleDeleteClick(id) {
    setDeleteConfirm({ isOpen: true, id });
  }

  async function handleDeleteConfirm() {
    try {
      await remove(deleteConfirm.id);
      toast.success("Submission deleted successfully!");
      setDeleteConfirm({ isOpen: false, id: null });
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete submission");
      setDeleteConfirm({ isOpen: false, id: null });
    }
  }

  async function handleUpdate(form) {
    try {
      await update(editing.id, form);
      setEditing(null);
      toast.success("Submission updated successfully!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update submission");
    }
  }

  // Convert snake_case to camelCase for editing
  const getEditingData = (item) => {
    return {
      id: item.id,
      fullName: item.full_name || item.fullName,
      phoneNumber: item.phone_number || item.phoneNumber,
      emailAddress: item.email_address || item.emailAddress,
    };
  };

  return (
    <div style={{ 
      padding: 20, 
      margin: "0 auto", 
      maxWidth: "50%",
      width: "100%",
      boxSizing: "border-box"
    }}>
      <h1>Good Morning ☀️</h1>

      {editing ? (
        <>
          <h3>Edit Submission</h3>
          <SubmissionForm
            initialData={getEditingData(editing)}
            onSubmit={handleUpdate}
            submitLabel="Update"
          />
          <button onClick={() => setEditing(null)}>Cancel</button>
        </>
      ) : (
        <>
          <h3>Create Submission</h3>
          <SubmissionForm onSubmit={handleCreate} submitLabel="Submit" />
        </>
      )}

      {loading && <div>Loading...</div>}

      <SubmissionList
        items={submissions}
        onEdit={(item) => setEditing(item)}
        onDelete={handleDeleteClick}
      />

      <ConfirmModal
        isOpen={deleteConfirm.isOpen}
        onClose={() => setDeleteConfirm({ isOpen: false, id: null })}
        onConfirm={handleDeleteConfirm}
        title="Delete Submission"
        message="Are you sure you want to delete this submission? This action cannot be undone."
      />

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </div>
  );
}
