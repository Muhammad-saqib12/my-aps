import React, { useState, useMemo } from "react";
import DataTable from "../../components/ui/DataTable";
import {
  Edit,
  Trash,
  Plus,
  RefreshCw,
  X,
  UserRoundCog,
} from "lucide-react";

const staticPermissions = [
  {
    _id: "1",
    permissionName: "View Users",
    permissionKey: "view_users",
    permissionSequence: 1,
    subPermissions: [],
  },
  {
    _id: "2",
    permissionName: "Add User",
    permissionKey: "add_user",
    permissionSequence: 2,
    subPermissions: [],
  },
  {
    _id: "3",
    permissionName: "Edit User",
    permissionKey: "edit_user",
    permissionSequence: 3,
    subPermissions: [],
  },
  {
    _id: "4",
    permissionName: "Delete User",
    permissionKey: "delete_user",
    permissionSequence: 4,
    subPermissions: [],
  },
  {
    _id: "5",
    permissionName: "View All Roles",
    permissionKey: "view_all_roles",
    permissionSequence: 5,
    subPermissions: [
      {
        permissionName: "View Role Details",
        permissionKey: "view_role_details",
      },
    ],
  },
];

const getPermissionName = (item) => {
  return (
    item?.permissionName ||
    item?.name ||
    item?.permission_name ||
    "Unnamed Permission"
  );
};

const formatSubPermissions = (subPermissions) => {
  if (!Array.isArray(subPermissions) || subPermissions.length === 0) {
    return "-";
  }

  if (subPermissions.length <= 4) {
    return subPermissions
      .map((p) => {
        const name = p.permissionName || p.name || p.permission_name;
        return name;
      })
      .join(", ");
  }

  const displayItems = subPermissions
    .slice(0, 4)
    .map((p) => {
      const name = p.permissionName || p.name || p.permission_name;
      return name;
    })
    .join(", ");

  return (
    <div
      className="max-w-[250px] truncate"
      title={subPermissions
        .map((p) => {
          const name = p.permissionName || p.name || p.permission_name;
          return name;
        })
        .join(", ")}
    >
      {displayItems} +{subPermissions.length - 4} more
    </div>
  );
};

export default function Permissions() {
  const [permissions, setPermissions] = useState(staticPermissions);
  const [loading] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedPermission, setSelectedPermission] = useState(null);
  const [formData, setFormData] = useState({
    permissionName: "",
    permissionKey: "",
    permissionSequence: "",
  });

  const permissionMap = useMemo(() => {
    const map = {};
    if (Array.isArray(permissions)) {
      permissions.forEach((permission) => {
        if (permission && permission._id) {
          map[permission._id] = permission;
        }
      });
    }
    return map;
  }, [permissions]);

  const handleDeleteClick = (permission) => {
    setSelectedPermission(permission);
    setShowDeleteConfirm(true);
  };

  const handleConfirmDelete = () => {
    if (selectedPermission) {
      console.log("Delete permission:", selectedPermission);
      setShowDeleteConfirm(false);
      setSelectedPermission(null);
    }
  };

  const handleCancelDelete = () => {
    setShowDeleteConfirm(false);
    setSelectedPermission(null);
  };

  const handleEditClick = (permission) => {
    setSelectedPermission(permission);
    setFormData({
      permissionName: getPermissionName(permission),
      permissionKey: permission.permissionKey || "",
      permissionSequence: permission.permissionSequence || "",
    });
    setShowEditModal(true);
  };

  const handleCloseEdit = () => {
    setShowEditModal(false);
    setSelectedPermission(null);
    setFormData({
      permissionName: "",
      permissionKey: "",
      permissionSequence: "",
    });
  };

  const handleSaveEdit = () => {
    if (selectedPermission) {
      const updated = permissions.map((p) =>
        p._id === selectedPermission._id
          ? { ...p, ...formData, permissionSequence: parseInt(formData.permissionSequence) || p.permissionSequence }
          : p
      );
      setPermissions(updated);
      handleCloseEdit();
    }
  };

  const handleAddClick = () => {
    setFormData({
      permissionName: "",
      permissionKey: "",
      permissionSequence: "",
    });
    setShowAddModal(true);
  };

  const handleCloseAdd = () => {
    setShowAddModal(false);
    setFormData({
      permissionName: "",
      permissionKey: "",
      permissionSequence: "",
    });
  };

  const handleSaveAdd = () => {
    if (formData.permissionName && formData.permissionKey) {
      const newPermission = {
        _id: String(permissions.length + 1),
        permissionName: formData.permissionName,
        permissionKey: formData.permissionKey,
        permissionSequence: parseInt(formData.permissionSequence) || permissions.length + 1,
        subPermissions: [],
      };
      setPermissions([...permissions, newPermission]);
      handleCloseAdd();
    }
  };

  const handleSync = async () => {
    setIsSyncing(true);
    setTimeout(() => {
      console.log("Permissions synced");
      setIsSyncing(false);
    }, 1500);
  };

  const renderActions = (permissionId) => {
    const permission = permissionMap[permissionId];

    if (!permission)
      return <div className="flex items-center justify-center gap-2">-</div>;

    return (
      <div className="flex items-center justify-center gap-2">
        <button
          onClick={() => handleEditClick(permission)}
          className="p-1.5 text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 rounded-md transition-colors duration-200 cursor-pointer"
          title="Edit Permission"
        >
          <Edit className="w-4 h-4" />
        </button>

        <button
          onClick={() => handleDeleteClick(permission)}
          className="p-1.5 text-red-600 cursor-pointer hover:text-white hover:bg-red-600 bg-red-50 rounded-md transition-colors duration-200"
          title="Delete Permission"
        >
          <Trash className="w-4 h-4" />
        </button>
      </div>
    );
  };

  const prepareTableItems = () => {
    if (!Array.isArray(permissions)) return [];

    return permissions
      .filter((permission) => permission && typeof permission === "object")
      .map((permission, index) => {
        if (!permission._id) return null;

        return {
          serial: index + 1,
          actions: renderActions(permission._id),
          name: getPermissionName(permission),
          key: permission.permissionKey || "-",
          sequence: permission.permissionSequence || "-",
          sub_permissions: formatSubPermissions(permission.subPermissions),
        };
      })
      .filter(Boolean);
  };

  const syncButton = (
    <button
      onClick={handleSync}
      disabled={isSyncing}
      className="px-4 py-2 cursor-pointer text-sm font-medium rounded-md border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-60 transition-colors duration-200 flex items-center gap-2"
    >
      <RefreshCw className={`w-4 h-4 ${isSyncing ? "animate-spin" : ""}`} />
      <span>{isSyncing ? "Syncing..." : "Sync All"}</span>
    </button>
  );

  const addPermissionButton = (
    <button
      onClick={handleAddClick}
      className="px-4 py-2 cursor-pointer text-sm font-medium rounded-md border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 transition-colors duration-200 flex items-center gap-2"
    >
      <Plus className="w-4 h-4" />
      <span>Add Permission</span>
    </button>
  );

  return (
    <div className="flex-1 flex flex-col">
      <div className="p-3 md:p-6">
        <DataTable
          title={
            <div className="flex items-center gap-2">
              <UserRoundCog className="w-5 h-5" />
              <span>Permissions</span>
            </div>
          }
          searchBox
          searchPlaceholder="Search permissions..."
          isLoading={loading}
          pagination={true}
          exportData={true}
          actionButtons={
            <div className="flex items-center gap-2">
              {syncButton}
              {addPermissionButton}
            </div>
          }
          heads={[
            "Sr#",
            "Actions",
            "Permission Name",
            "Key",
            "Sequence",
            "Sub Permissions",
          ]}
          items={prepareTableItems()}
        />
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && selectedPermission && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Confirm Delete
              </h3>
              <p className="text-gray-600 mb-6">
                Are you sure you want to delete permission{" "}
                <span className="font-medium">
                  {getPermissionName(selectedPermission)}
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
      {showEditModal && selectedPermission && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-gray-900">
                  Edit Permission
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
                    Permission Name
                  </label>
                  <input
                    type="text"
                    value={formData.permissionName}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        permissionName: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Permission Key
                  </label>
                  <input
                    type="text"
                    value={formData.permissionKey}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        permissionKey: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Sequence
                  </label>
                  <input
                    type="number"
                    value={formData.permissionSequence}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        permissionSequence: parseInt(e.target.value) || "",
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
                  Add Permission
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
                    Permission Name
                  </label>
                  <input
                    type="text"
                    value={formData.permissionName}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        permissionName: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Permission Key
                  </label>
                  <input
                    type="text"
                    value={formData.permissionKey}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        permissionKey: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Sequence
                  </label>
                  <input
                    type="number"
                    value={formData.permissionSequence}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        permissionSequence: e.target.value,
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
}
