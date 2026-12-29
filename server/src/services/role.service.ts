import { Injectable } from '@nestjs/common';
import moment from 'moment';
import { APIResponse, Role } from '../interface/dbinterface';
import { getRoleList, setNewRoleData } from '../middleware/roles';
import { randomUUID } from 'node:crypto';

@Injectable()
export class RoleService {
  getAllRoles(): APIResponse {
    const rolelist: Role[] = getRoleList();
    if (!rolelist?.length) {
      return {
        success: false,
        message: 'no roles found',
        data: [],
      };
    }
    return {
      success: true,
      message: 'successfully retrieved all roles',
      data: rolelist,
    };
  }
  createRole(role: Role): APIResponse {
    return setNewRoleData({
      _id: randomUUID(),
      name: role.name,
      permissions: {
        canCreateFile: role.permissions.canCreateFile || false,
        canCreateFolder: role.permissions.canCreateFolder || false,
        canDeleteFile: role.permissions.canDeleteFile || false,
        canDeleteFolder: role.permissions.canDeleteFolder || false,
        canViewFile: role.permissions.canViewFile || false,
        canViewFolder: role.permissions.canViewFolder || false,
        canDownloadFile: role.permissions.canDownloadFile || false,
        canDownloadFolder: role.permissions.canDownloadFolder || false,
        canRenameFile: role.permissions.canRenameFile || false,
        canRenameFolder: role.permissions.canRenameFolder || false,
        canUploadFile: role.permissions.canUploadFile || false,
        canUploadFolder: role.permissions.canUploadFolder || false,
      },
      createdAt: moment().format(),
      updatedAt: moment().format(),
    });
  }
}
