export type UserRole = "admin" | "staff" | "student";
export type RegistrationStatus = "new" | "contacted" | "enrolled" | "archived";

export type Permission =
  | "portal:access"
  | "submissions:read"
  | "submissions:update"
  | "submissions:delete"
  | "submissions:export"
  | "users:read"
  | "users:manage"
  | "audit:read";

export const ROLE_LABELS: Record<UserRole, string> = {
  admin: "Quản trị viên",
  staff: "Cố vấn / Giảng viên",
  student: "Học viên / Phụ huynh",
};

export const ROLE_PERMISSIONS: Record<UserRole, Permission[]> = {
  admin: [
    "portal:access",
    "submissions:read",
    "submissions:update",
    "submissions:delete",
    "submissions:export",
    "users:read",
    "users:manage",
    "audit:read",
  ],
  staff: [
    "portal:access",
    "submissions:read",
    "submissions:update",
    "submissions:export",
  ],
  student: ["portal:access"],
};

export const PERMISSION_DESCRIPTIONS: Record<Permission, string> = {
  "portal:access": "Truy cập Cổng học viên & quản lý hồ sơ cá nhân",
  "submissions:read": "Xem danh sách đăng ký tư vấn, email bản tin & ý tưởng Lab",
  "submissions:update": "Cập nhật trạng thái & ghi chú xử lý đăng ký tư vấn",
  "submissions:delete": "Xóa bản ghi dữ liệu form",
  "submissions:export": "Xuất dữ liệu Excel / CSV",
  "users:read": "Xem danh sách tài khoản & phiên đăng nhập",
  "users:manage": "Tạo tài khoản, phân quyền vai trò & khóa/mở tài khoản",
  "audit:read": "Xem nhật ký bảo mật & hoạt động hệ thống",
};

export function hasPermission(role: UserRole, permission: Permission): boolean {
  return ROLE_PERMISSIONS[role]?.includes(permission) ?? false;
}

export function getPermissionsForRole(role: UserRole): Permission[] {
  return ROLE_PERMISSIONS[role] ?? [];
}

export function isValidRole(value: string): value is UserRole {
  return value === "admin" || value === "staff" || value === "student";
}
