"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { KeyRound, Lock, Plus, Trash2, Unlock, UserPlus } from "lucide-react";
import type { AuditLogRecord, SafeUser, UserRole } from "@/lib/db";
import { ROLE_LABELS } from "@/lib/rbac";
import { AdminHeaderBar } from "@/components/AdminHeaderBar";

type AdminUserRow = SafeUser & { active_sessions: number };

interface AdminUsersViewProps {
  currentUser: SafeUser;
  storage: string;
  initialUsers: AdminUserRow[];
  initialAuditLogs: AuditLogRecord[];
}

function formatTime(iso: string | null): string {
  if (!iso) return "—";
  try {
    return new Date(iso).toLocaleString("vi-VN", {
      timeZone: "Asia/Ho_Chi_Minh",
      hour12: false,
    });
  } catch {
    return iso;
  }
}

export function AdminUsersView({
  currentUser,
  storage,
  initialUsers,
  initialAuditLogs,
}: AdminUsersViewProps) {
  const router = useRouter();
  const [users, setUsers] = useState<AdminUserRow[]>(initialUsers);
  const [auditLogs, setAuditLogs] = useState<AuditLogRecord[]>(initialAuditLogs);
  const [notice, setNotice] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<number | null>(null);

  // Create user form
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<UserRole>("staff");
  const [creating, setCreating] = useState(false);

  // Reset password modal state
  const [resetTarget, setResetTarget] = useState<AdminUserRow | null>(null);
  const [resetPasswordVal, setResetPasswordVal] = useState("");

  const reloadData = async () => {
    try {
      const res = await fetch("/api/admin/users", { cache: "no-store" });
      const data = await res.json();
      if (data.ok) {
        setUsers(data.users);
        setAuditLogs(data.auditLogs);
      }
    } catch {
      router.refresh();
    }
  };

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (creating) return;
    setCreating(true);
    setNotice(null);
    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, email, phone, password, role }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setNotice(data.error || "Không thể tạo tài khoản.");
        return;
      }
      setFullName("");
      setEmail("");
      setPhone("");
      setPassword("");
      setRole("staff");
      setNotice(`Đã tạo tài khoản ${data.user.email} (${ROLE_LABELS[data.user.role as UserRole]}).`);
      await reloadData();
    } catch {
      setNotice("Lỗi kết nối khi tạo tài khoản.");
    } finally {
      setCreating(false);
    }
  };

  const handleUpdateUser = async (
    userId: number,
    patch: { role?: UserRole; isActive?: boolean; newPassword?: string }
  ) => {
    setBusyId(userId);
    setNotice(null);
    try {
      const res = await fetch(`/api/admin/users/${userId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setNotice(data.error || "Không thể cập nhật tài khoản.");
        return;
      }
      setNotice("Đã cập nhật phân quyền / trạng thái tài khoản.");
      await reloadData();
    } catch {
      setNotice("Lỗi kết nối khi cập nhật tài khoản.");
    } finally {
      setBusyId(null);
    }
  };

  const handleDeleteUser = async (u: AdminUserRow) => {
    setBusyId(u.id);
    setNotice(null);
    try {
      const res = await fetch(`/api/admin/users/${u.id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setNotice(data.error || "Không thể xóa tài khoản.");
        return;
      }
      setNotice(`Đã xóa tài khoản ${u.email}.`);
      await reloadData();
    } catch {
      setNotice("Lỗi kết nối khi xóa tài khoản.");
    } finally {
      setBusyId(null);
    }
  };

  const adminCount = users.filter((u) => u.role === "admin").length;
  const staffCount = users.filter((u) => u.role === "staff").length;
  const studentCount = users.filter((u) => u.role === "student").length;
  const activeSessions = users.reduce((sum, u) => sum + u.active_sessions, 0);

  return (
    <div className="min-h-screen bg-[#F5F6F8] text-[#0B0F19] p-5 sm:p-10">
      <div className="max-w-6xl mx-auto space-y-6">
        <AdminHeaderBar
          currentUser={currentUser}
          storage={storage}
          activeTab="users"
          title={`Quản lý tài khoản & Phân quyền (${users.length})`}
          subtitle="Phân vai trò Quản trị viên / Cố vấn / Học viên, khóa phiên đăng nhập và theo dõi Audit Log trên PostgreSQL."
        />

        {notice && (
          <div className="px-4 py-3 rounded-2xl bg-[#070B14] text-white text-sm flex items-center justify-between">
            <span>{notice}</span>
            <button
              type="button"
              onClick={() => setNotice(null)}
              className="text-xs text-[#D4F638] font-bold cursor-pointer"
            >
              Đóng
            </button>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-[#E6E8EE] rounded-2xl p-5">
            <p className="text-xs font-mono uppercase text-[#5E6675]">Quản trị viên</p>
            <p className="text-3xl font-bold mt-1">{adminCount}</p>
          </div>
          <div className="bg-white border border-[#E6E8EE] rounded-2xl p-5">
            <p className="text-xs font-mono uppercase text-[#5E6675]">Cố vấn / Staff</p>
            <p className="text-3xl font-bold mt-1">{staffCount}</p>
          </div>
          <div className="bg-white border border-[#E6E8EE] rounded-2xl p-5">
            <p className="text-xs font-mono uppercase text-[#5E6675]">Học viên</p>
            <p className="text-3xl font-bold mt-1">{studentCount}</p>
          </div>
          <div className="bg-white border border-[#E6E8EE] rounded-2xl p-5">
            <p className="text-xs font-mono uppercase text-[#5E6675]">Phiên đang mở</p>
            <p className="text-3xl font-bold mt-1 text-[#9BC110]">{activeSessions}</p>
          </div>
        </div>

        {/* Create User Form */}
        <section className="bg-white border border-[#E6E8EE] rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <UserPlus className="w-5 h-5 text-[#FF6B00]" />
            <h2 className="text-lg font-semibold">Cấp tài khoản mới &amp; Phân vai trò</h2>
          </div>

          <form
            onSubmit={handleCreateUser}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3"
          >
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Họ và tên *"
              className="px-3.5 py-2.5 rounded-xl bg-[#F5F6F8] border border-[#E6E8EE] text-sm"
            />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email *"
              className="px-3.5 py-2.5 rounded-xl bg-[#F5F6F8] border border-[#E6E8EE] text-sm"
            />
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Số điện thoại"
              className="px-3.5 py-2.5 rounded-xl bg-[#F5F6F8] border border-[#E6E8EE] text-sm"
            />
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Mật khẩu (>= 6 ký tự) *"
              className="px-3.5 py-2.5 rounded-xl bg-[#F5F6F8] border border-[#E6E8EE] text-sm"
            />
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as UserRole)}
              className="px-3.5 py-2.5 rounded-xl bg-[#F5F6F8] border border-[#E6E8EE] text-sm font-semibold"
            >
              <option value="student">Học viên (student)</option>
              <option value="staff">Cố vấn (staff)</option>
              <option value="admin">Quản trị viên (admin)</option>
            </select>
            <button
              type="submit"
              disabled={creating}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#D4F638] hover:bg-[#C5EB20] disabled:opacity-60 text-[#0B0F19] text-sm font-bold cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{creating ? "Đang tạo..." : "Tạo tài khoản"}</span>
            </button>
          </form>
        </section>

        {/* Users Table */}
        <section className="bg-white border border-[#E6E8EE] rounded-2xl p-6 overflow-x-auto">
          <h2 className="text-lg font-semibold mb-4">
            Danh sách tài khoản &amp; Phân quyền ({users.length})
          </h2>
          <table className="w-full text-sm text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E6E8EE] text-[#5E6675]">
                <th className="py-2.5 pr-4">#</th>
                <th className="py-2.5 pr-4">Họ tên &amp; Email</th>
                <th className="py-2.5 pr-4">SĐT</th>
                <th className="py-2.5 pr-4">Vai trò (Role)</th>
                <th className="py-2.5 pr-4">Trạng thái</th>
                <th className="py-2.5 pr-4">Phiên / Đăng nhập cuối</th>
                <th className="py-2.5 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => {
                const isSelf = u.id === currentUser.id;
                return (
                  <tr key={u.id} className="border-b border-[#E6E8EE]/60">
                    <td className="py-3 pr-4 font-mono text-xs text-[#5E6675]">
                      {u.id}
                    </td>
                    <td className="py-3 pr-4">
                      <p className="font-semibold">
                        {u.full_name}{" "}
                        {isSelf && (
                          <span className="ml-1 px-2 py-0.5 rounded-full bg-[#D4F638] text-[#0B0F19] text-[10px] font-bold">
                            Bạn
                          </span>
                        )}
                      </p>
                      <p className="text-xs text-[#5E6675]">{u.email}</p>
                    </td>
                    <td className="py-3 pr-4 text-xs font-mono">{u.phone || "—"}</td>
                    <td className="py-3 pr-4">
                      <select
                        value={u.role}
                        disabled={busyId === u.id || isSelf}
                        onChange={(e) =>
                          handleUpdateUser(u.id, { role: e.target.value as UserRole })
                        }
                        className="px-2.5 py-1.5 rounded-lg bg-[#F5F6F8] border border-[#E6E8EE] text-xs font-semibold disabled:opacity-60"
                      >
                        <option value="student">Học viên (student)</option>
                        <option value="staff">Cố vấn (staff)</option>
                        <option value="admin">Quản trị viên (admin)</option>
                      </select>
                    </td>
                    <td className="py-3 pr-4">
                      <span
                        className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${
                          u.is_active
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : "bg-red-50 text-red-700 border border-red-200"
                        }`}
                      >
                        {u.is_active ? "Đang hoạt động" : "Đã khóa"}
                      </span>
                    </td>
                    <td className="py-3 pr-4 text-xs text-[#5E6675]">
                      <p className="font-mono">{u.active_sessions} phiên</p>
                      <p>{formatTime(u.last_login_at)}</p>
                    </td>
                    <td className="py-3 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1">
                        <button
                          type="button"
                          title="Đặt lại mật khẩu"
                          onClick={() => {
                            setResetTarget(u);
                            setResetPasswordVal("");
                          }}
                          className="p-2 rounded-lg text-[#5E6675] hover:text-[#0B0F19] hover:bg-[#F5F6F8] cursor-pointer"
                        >
                          <KeyRound className="w-4 h-4" />
                        </button>
                        {!isSelf && (
                          <>
                            <button
                              type="button"
                              disabled={busyId === u.id}
                              title={u.is_active ? "Khóa tài khoản" : "Mở khóa tài khoản"}
                              onClick={() =>
                                handleUpdateUser(u.id, { isActive: !u.is_active })
                              }
                              className="p-2 rounded-lg text-[#5E6675] hover:text-[#0B0F19] hover:bg-[#F5F6F8] cursor-pointer"
                            >
                              {u.is_active ? (
                                <Lock className="w-4 h-4" />
                              ) : (
                                <Unlock className="w-4 h-4" />
                              )}
                            </button>
                            <button
                              type="button"
                              disabled={busyId === u.id}
                              title="Xóa tài khoản"
                              onClick={() => handleDeleteUser(u)}
                              className="p-2 rounded-lg text-[#5E6675] hover:text-red-600 hover:bg-red-50 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>

        {/* Audit Logs */}
        <section className="bg-white border border-[#E6E8EE] rounded-2xl p-6 overflow-x-auto">
          <h2 className="text-lg font-semibold mb-4">
            Nhật ký bảo mật &amp; Phân quyền ({auditLogs.length})
          </h2>
          <table className="w-full text-sm text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E6E8EE] text-[#5E6675]">
                <th className="py-2.5 pr-4">Thời gian</th>
                <th className="py-2.5 pr-4">Tài khoản thực hiện</th>
                <th className="py-2.5 pr-4">Hành động</th>
                <th className="py-2.5 pr-4">Đối tượng</th>
                <th className="py-2.5">Chi tiết</th>
              </tr>
            </thead>
            <tbody>
              {auditLogs.map((log) => (
                <tr key={log.id} className="border-b border-[#E6E8EE]/60 text-xs">
                  <td className="py-2.5 pr-4 whitespace-nowrap text-[#5E6675]">
                    {formatTime(log.created_at)}
                  </td>
                  <td className="py-2.5 pr-4 font-medium">
                    {log.actor_email || "—"}
                  </td>
                  <td className="py-2.5 pr-4 font-mono text-[#0B0F19]">
                    {log.action}
                  </td>
                  <td className="py-2.5 pr-4 font-mono text-[#5E6675]">
                    {log.target || "—"}
                  </td>
                  <td className="py-2.5 text-[#5E6675]">{log.detail || "—"}</td>
                </tr>
              ))}
              {auditLogs.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-6 text-center text-[#5E6675]">
                    Chưa có nhật ký hoạt động nào.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </section>
      </div>

      {/* Password Reset Modal */}
      {resetTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#070B14]/70 backdrop-blur-sm"
          onClick={() => setResetTarget(null)}
        >
          <div
            className="w-full max-w-md bg-white rounded-2xl border border-[#E6E8EE] p-6 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-bold">Đặt lại mật khẩu</h3>
            <p className="text-sm text-[#5E6675]">
              Tài khoản: <strong className="text-[#0B0F19]">{resetTarget.email}</strong>
            </p>
            <input
              type="password"
              minLength={6}
              value={resetPasswordVal}
              onChange={(e) => setResetPasswordVal(e.target.value)}
              placeholder="Nhập mật khẩu mới (>= 6 ký tự)"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F5F6F8] border border-[#E6E8EE] text-sm"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setResetTarget(null)}
                className="px-4 py-2 rounded-xl bg-[#F5F6F8] text-sm font-semibold cursor-pointer"
              >
                Hủy
              </button>
              <button
                type="button"
                disabled={resetPasswordVal.length < 6}
                onClick={async () => {
                  const targetId = resetTarget.id;
                  const nextPw = resetPasswordVal;
                  setResetTarget(null);
                  await handleUpdateUser(targetId, { newPassword: nextPw });
                }}
                className="px-4 py-2 rounded-xl bg-[#D4F638] hover:bg-[#C5EB20] disabled:opacity-50 text-[#0B0F19] text-sm font-bold cursor-pointer"
              >
                Xác nhận đổi mật khẩu
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
