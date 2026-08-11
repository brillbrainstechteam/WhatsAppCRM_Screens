import { Navigate, Route, Routes } from 'react-router-dom';
import { RequireCapability } from '../components';
import { CustomRoleDrawer } from '../overlays/CustomRoleDrawer';
import RoleDetailScreen from './RoleDetailScreen';
import RoleDirectoryScreen from './RoleDirectoryScreen';

/** Registers /settings/team/roles* (TSET-S01/S02) plus the Custom Role wizard overlay. Owner-only (permissions.ts `manageRoles`). */
export function RolesSettingsRoutes() {
  return (
    <RequireCapability capability="manageRoles" area="Roles & Permissions">
      <Routes>
        <Route index element={<RoleDirectoryScreen />} />
        <Route path=":roleId" element={<RoleDetailScreen />} />
        <Route path="*" element={<Navigate to="/settings/team/roles" replace />} />
      </Routes>
      <CustomRoleDrawer />
    </RequireCapability>
  );
}
