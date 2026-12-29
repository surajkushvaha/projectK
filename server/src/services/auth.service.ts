import { Injectable } from '@nestjs/common';
import moment from 'moment';
import { APIResponse, User } from '../interface/dbinterface';
import { getRoleList } from '../middleware/roles';
import {
  addUser,
  getUserByEmailAndPassword,
  getUserList,
} from '../middleware/users';
import { randomUUID } from 'node:crypto';

@Injectable()
export class AuthService {
  getLogin(email: string, password: string): APIResponse {
    return getUserByEmailAndPassword(email, password);
  }
  createUser(user: User): APIResponse {
    // Only the first account is an administrator; the rest can view.
    const roleName = getUserList().length ? 'Viewer' : 'Administrator';
    const role = getRoleList().find((r) => r.name === roleName);
    if (!role) {
      return { success: false, message: `Role ${roleName} is missing` };
    }
    return addUser({
      _id: randomUUID(),
      username: user.username,
      email: user.email,
      roleId: role._id,
      password: user.password,
      createdAt: moment().format(),
      updatedAt: moment().format(),
    });
  }
}
