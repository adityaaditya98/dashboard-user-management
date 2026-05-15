function UserForm({
  editingId,
  formData,
  onCancel,
  onChange,
  onSubmit,
}) {
  return (
    <form className="user-form" onSubmit={onSubmit}>
      <div className="form-heading">
        <h2>{editingId ? 'Edit User' : 'Add New User'}</h2>
        {editingId && (
          <button className="ghost-button" type="button" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>

      <label>
        Full Name
        <input
          name="name"
          onChange={onChange}
          placeholder="Enter full name"
          type="text"
          value={formData.name}
          required
        />
      </label>

      <label>
        Email Address
        <input
          name="email"
          onChange={onChange}
          placeholder="name@example.com"
          type="email"
          value={formData.email}
          required
        />
      </label>

      <div className="form-row">
        <label>
          Role
          <select name="role" onChange={onChange} value={formData.role}>
            <option>Admin</option>
            <option>Editor</option>
            <option>Viewer</option>
          </select>
        </label>

        <label>
          Status
          <select name="status" onChange={onChange} value={formData.status}>
            <option>Active</option>
            <option>Inactive</option>
          </select>
        </label>
      </div>

      <button className="primary-button" type="submit">
        {editingId ? 'Update User' : 'Create User'}
      </button>
    </form>
  );
}

export default UserForm;
