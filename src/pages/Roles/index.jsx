import React, { useState, useMemo } from "react";
import DataTable from "../../components/ui/DataTable";
import { Edit, Plus, Trash, UserCog, X, Group } from "lucide-react";

const staticRoles = [
  {
    _id: "1",
    name: "Admin",
    type: "admin",
    level: 100,
    permissions: ["view_users", "edit_user", "delete_user", "add_user"],
    isDeletable: false,
  },
  {
    _id: "2",
    name: "Editor",
    type: "user",
    level: 50,
    permissions: ["view_users", "edit_user"],
    isDeletable: true,
  },
  {
    _id: "3",
    name: "Viewer",
    type: "user",
    level: 30,
    permissions: ["view_users"],
    isDeletable: true,
  },
  {
    _id: "4",
    name: "User",
    type: "user",
    level: 20,
    permissions: [],
    isDeletable: true,
  },
  {
    _id: "5",
    name: "Super Admin",
    type: "admin",
    level: 100,
    permissions: ["view_users", "edit_user", "delete_user", "add_user", "view_all_roles", "edit_role", "delete_role"],
    isDeletable: false,
  },
];

const formatPermissions = (permissions) => {
  if (!Array.isArray(permissions) || permissions.length === 0) {
    return "-";
  }

  if (permissions.length <= 2) {
    return permissions.join(", ");
  }

  return (
    <div className="max-w-[250px] truncate" title={permissions.join(", ")}>
      {permissions.slice(0, 2).join(", ")} +{permissions.length - 2} more
    </div>
  );
};

const Roles = () => {
  const [roles, setRoles] = useState(staticRoles);
  const [loading] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedRole, setSelectedRole] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    type: "user",
    level: 30,
  });

  const roleMap = useMemo(() => {
    const map = {};
    if (Array.isArray(roles)) {
      roles.forEach((role) => {
        if (role && role._id) {
          map[role._id] = role;
        }
      });
    }
    return map;
  }, [roles]);

  const handleDeleteClick = (role) => {
    setSelectedRole(role);
    setShowDeleteConfirm(true);
  };

  const handleConfirmDelete = () => {
    if (selectedRole) {
      console.log("Delete role:", selectedRole);
      setShowDeleteConfirm(false);
      setSelectedRole(null);
    }
  };

  const handleCancelDelete = () => {
    setShowDeleteConfirm(false);
    setSelectedRole(null);
  };

  const handleEditClick = (role) => {
    setSelectedRole(role);
    setFormData({
      name: role.name || "",
      type: role.type || "user",
      level: role.level || 30,
    });
    setShowEditModal(true);
  };

  const handleCloseEdit = () => {
    setShowEditModal(false);
    setSelectedRole(null);
    setFormData({
      name: "",
      type: "user",
      level: 30,
    });
  };

  const handleSaveEdit = () => {
    if (selectedRole) {
      const updated = roles.map((r) =>
        r._id === selectedRole._id
          ? { ...r, ...formData, level: parseInt(formData.level) || r.level }
          : r
      );
      setRoles(updated);
      handleCloseEdit();
    }
  };

  const handleAddClick = () => {
    setFormData({
      name: "",
      type: "user",
      level: 30,
    });
    setShowAddModal(true);
  };

  const handleCloseAdd = () => {
    setShowAddModal(false);
    setFormData({
      name: "",
      type: "user",
      level: 30,
    });
  };

  const handleSaveAdd = () => {
    if (formData.name) {
      const newRole = {
        _id: String(roles.length + 1),
        name: formData.name,
        type: formData.type,
        level: parseInt(formData.level) || 30,
        permissions: [],
        isDeletable: true,
      };
      setRoles([...roles, newRole]);
      handleCloseAdd();
    }
  };

  const renderActions = (roleId) => {
    const role = roleMap[roleId];

    if (!role)
      return <div className="flex items-center justify-center gap-2">-</div>;

    return (
      <div className="flex items-center gap-2">
        {!role.isDeletable ? (
          <button
            disabled
            className="p-1.5 text-gray-400 bg-gray-100 rounded-md cursor-not-allowed"
            title="System Role (Cannot Edit)"
          >
            <Edit className="w-4 h-4" />
          </button>
        ) : (
          <button
            onClick={() => handleEditClick(role)}
            className="p-1.5 text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 rounded-md transition-colors duration-200 cursor-pointer"
            title="Edit Role"
          >
            <Edit className="w-4 h-4" />
          </button>
        )}

        {!role.isDeletable ? (
          <button
            disabled
            className="p-1.5 text-gray-400 bg-gray-100 rounded-md cursor-not-allowed"
            title="System Role (Cannot Delete)"
          >
            <Trash className="w-4 h-4" />
          </button>
        ) : (
          <button
            onClick={() => handleDeleteClick(role)}
            className="p-1.5 text-red-600 cursor-pointer hover:text-white hover:bg-red-600 bg-red-50 rounded-md transition-colors duration-200"
            title="Delete Role"
          >
            <Trash className="w-4 h-4" />
          </button>
        )}
        <button
          onClick={() => console.log("Manage permissions for role:", role)}
          className="flex items-center gap-1 ml-1 text-sm cursor-pointer text-primary-600 hover:underline"
          title="Manage Permissions"
        >
          <UserCog className="w-5 h-5" />
          Permissions
        </button>
      </div>
    );
  };

  const prepareTableItems = () => {
    if (!Array.isArray(roles)) return [];

    return roles
      .filter((role) => role && typeof role === "object")
      .map((role, index) => {
        if (!role._id) return null;

        return {
          serial: index + 1,
          actions: renderActions(role._id),
          name: role.name || "Unnamed Role",
          type: role.type || "-",
          level: role.level || "-",
          permissions: formatPermissions(role.permissions),
          isDeletable:
            typeof role.isDeletable === "boolean" ? (
              <span
                className={`px-2 py-1 ${
                  role.isDeletable
                    ? "bg-green-100 text-green-800"
                    : "bg-red-100 text-red-800"
                } rounded-full text-xs font-medium`}
              >
                {role.isDeletable ? "Yes" : "No"}
              </span>
            ) : (
              "-"
            ),
        };
      })
      .filter(Boolean);
  };

  const addRoleButton = (
    <button
      onClick={handleAddClick}
      className="px-4 py-2 cursor-pointer text-sm font-medium rounded-md border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 transition-colors duration-200 flex items-center gap-2"
    >
      <Plus className="w-4 h-4" />
      <span>Add Role</span>
    </button>
  );

  return (
    <div className="flex-1 flex flex-col">
      <div className="p-3 md:p-6">
        <DataTable
          title={
            <div className="flex items-center gap-2">
              <Group className="w-5 h-5" />
              <span>Roles</span>
            </div>
          }
          searchBox
          searchPlaceholder="Search roles..."
          isLoading={loading}
          pagination={true}
          exportData={true}
          actionButtons={addRoleButton}
          heads={[
            "Sr#",
            "Actions",
            "Role Name",
            "Type",
            "Level",
            "Permissions",
            "Deletable",
          ]}
          items={prepareTableItems()}
        />
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && selectedRole && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Confirm Delete
              </h3>
              <p className="text-gray-600 mb-6">
                Are you sure you want to delete role{" "}
                <span className="font-medium">{selectedRole.name}</span>? This
                action cannot be undone.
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
      {showEditModal && selectedRole && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  Edit Role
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
                    Role Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Type
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) =>
                      setFormData({ ...formData, type: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Level
                  </label>
                  <input
                    type="number"
                    value={formData.level}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        level: parseInt(e.target.value) || 30,
                      })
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

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  Add Role
                </h3>
                <button
                  onClick={handleCloseAdd}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Role Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Type
                  </label>
                  <select
                    value={formData.type}
                    onChange={(e) =>
                      setFormData({ ...formData, type: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Level
                  </label>
                  <input
                    type="number"
                    value={formData.level}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        level: parseInt(e.target.value) || 30,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-3 mt-6">
                <button
                  onClick={handleCloseAdd}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveAdd}
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors"
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Roles;
