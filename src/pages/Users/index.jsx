import React, { useState, useMemo } from "react";
import DataTable from "../../components/ui/DataTable";
import {
  Edit,
  Trash,
  Plus,
  X, 
  Users as UsersIcon,
} from "lucide-react";

const staticUsers = [
  {
    _id: "1",
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@example.com",
    username: "johndoe",
    roleName: "Admin",
    isVerified: true,
  },
  {
    _id: "2",
    firstName: "Jane",
    lastName: "Smith",
    email: "jane.smith@example.com",
    username: "janesmith",
    roleName: "User",
    isVerified: true,
  },
  {
    _id: "3",
    firstName: "Bob",
    lastName: "Johnson",
    email: "bob.johnson@example.com",
    username: "bobjohnson",
    roleName: "Editor",
    isVerified: false,
  },
  {
    _id: "4",
    firstName: "Alice",
    lastName: "Williams",
    email: "alice.williams@example.com",
    username: "alicewilliams",
    roleName: "Viewer",
    isVerified: true,
  },
  {
    _id: "5",
    firstName: "Charlie",
    lastName: "Brown",
    email: "charlie.brown@example.com",
    username: "charliebrown",
    roleName: "User",
    isVerified: false,
  },
];

export default function Users() {
  const [users] = useState(staticUsers);
  const [loading] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    username: "",
    roleName: "",
  });

  const userMap = useMemo(() => {
    const map = {};
    if (Array.isArray(users)) {
      users.forEach((user) => {
        if (user && user._id) {
          map[user._id] = user;
        }
      });
    }
    return map;
  }, [users]);

  const handleDeleteClick = (user) => {
    setSelectedUser(user);
    setShowDeleteConfirm(true);
  };

  const handleConfirmDelete = () => {
    if (selectedUser) {
      console.log("Delete user:", selectedUser);
      setShowDeleteConfirm(false);
      setSelectedUser(null);
    }
  };

  const handleCancelDelete = () => {
    setShowDeleteConfirm(false);
    setSelectedUser(null);
  };

  const handleEditClick = (user) => {
    setSelectedUser(user);
    setFormData({
      firstName: user.firstName || "",
      lastName: user.lastName || "",
      email: user.email || "",
      username: user.username || "",
      roleName: user.roleName || "",
    });
    setShowEditModal(true);
  };

  const handleCloseEdit = () => {
    setShowEditModal(false);
    setSelectedUser(null);
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      username: "",
      roleName: "",
    });
  };

  const handleSaveEdit = () => {
    if (selectedUser) {
      console.log("Update user:", selectedUser._id, formData);
      handleCloseEdit();
    }
  };

  const renderActions = (userId) => {
    const user = userMap[userId];

    if (!user)
      return <div className="flex items-center justify-center gap-2">-</div>;

    return (
      <div className="flex items-center justify-center gap-2">
        <button
          onClick={() => handleEditClick(user)}
          className="p-1.5 text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 rounded-md transition-colors duration-200 cursor-pointer"
          title="Edit User"
        >
          <Edit className="w-4 h-4" />
        </button>

        <button
          onClick={() => handleDeleteClick(user)}
          className="p-1.5 text-red-600 cursor-pointer hover:text-white hover:bg-red-600 bg-red-50 rounded-md transition-colors duration-200"
          title="Delete User"
        >
          <Trash className="w-4 h-4" />
        </button>
      </div>
    );
  };

  const prepareTableItems = () => {
    if (!Array.isArray(users)) return [];

    return users
      .filter((user) => user && typeof user === "object")
      .map((user, index) => {
        if (!user._id) return null;

        return {
          serial: index + 1,
          actions: renderActions(user._id),
          name: `${user.firstName || ""} ${user.lastName || ""}`.trim() || "-",
          email: user.email || "-",
          username: user.username || "-",
          role: user.roleName || "-",
          status: user.isVerified ? (
            <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
              Verified
            </span>
          ) : (
            <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-medium">
              Pending
            </span>
          ),
        };
      })
      .filter(Boolean);
  };

  const addUserButton = (
    <button
      onClick={() => console.log("Add new user")}
      className="px-4 py-2 cursor-pointer text-sm font-medium rounded-md border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 transition-colors duration-200 flex items-center gap-2"
    >
      <Plus className="w-4 h-4" />
      <span>Add User</span>
    </button>
  );

  return (
    <div className="flex-1 flex flex-col">
      <div className="p-3 md:p-6">
        <DataTable
          title={
            <div className="flex items-center gap-2">
              <UsersIcon className="w-5 h-5" />
              <span>Users</span>
            </div>
          }
          searchBox
          searchPlaceholder="Search users..."
          isLoading={loading}
          pagination={true}
          exportData={true}
          actionButtons={addUserButton}
          heads={[
            "Sr#",
            "Actions",
            "Name",
            "Email",
            "Username",
            "Role",
            "Status",
          ]}
          items={prepareTableItems()}
        />
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Confirm Delete
              </h3>
              <p className="text-gray-600 mb-6">
                Are you sure you want to delete user{" "}
                <span className="font-medium">
                  {selectedUser.firstName} {selectedUser.lastName}
                </span>
                ? This action cannot be undone.
              </p>
              <div className="flex justify-end gap-3">
                <button
                  onClick={handleCancelDelete}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmDelete}
                  className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 transition-colors"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {showEditModal && selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  Edit User
                </h3>
                <button
                  onClick={handleCloseEdit}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    First Name
                  </label>
                  <input
                    type="text"
                    value={formData.firstName}
                    onChange={(e) =>
                      setFormData({ ...formData, firstName: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Last Name
                  </label>
                  <input
                    type="text"
                    value={formData.lastName}
                    onChange={(e) =>
                      setFormData({ ...formData, lastName: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Username
                  </label>
                  <input
                    type="text"
                    value={formData.username}
                    onChange={(e) =>
                      setFormData({ ...formData, username: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Role
                  </label>
                  <input
                    type="text"
                    value={formData.roleName}
                    onChange={(e) =>
                      setFormData({ ...formData, roleName: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button
                  onClick={handleCloseEdit}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveEdit}
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
