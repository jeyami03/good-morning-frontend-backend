// src/components/SubmissionList.jsx
export default function SubmissionList({ items, onEdit, onDelete }) {
  return (
    <table border={1} cellPadding={8} style={{ width: "100%" }}>
      <thead>
        <tr>
          <th>Name</th>
          <th>Phone</th>
          <th>Email</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {items.map((item) => (
          <tr key={item.id}>
            <td>{item.full_name}</td>
            <td>{item.phone_number}</td>
            <td>{item.email_address}</td>
            <td style={{ display: "flex", justifyContent: "space-evenly" }}>
              <button onClick={() => onEdit(item)}>Edit</button>
              <button onClick={() => onDelete(item.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
