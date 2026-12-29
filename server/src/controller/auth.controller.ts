import { Body, Controller, Post } from '@nestjs/common';
import { APP_CONSTANTS } from '../constants/app.constants';
import { APIResponse, User } from '../interface/dbinterface';
import { refreshDatabase } from '../middleware/common';
import { logger } from '../middleware/logger';
import { AuthService } from '../services/auth.service';

@Controller()
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post(APP_CONSTANTS.PATH.LOGIN)
  loginApp(@Body() body: any): APIResponse {
    if (typeof body?.email === 'string' && typeof body.password === 'string') {
      return this.authService.getLogin(body.email, body.password);
    }
    logger.alert('Invalid request format.');
    return {
      success: false,
      message: 'Invalid request format.',
    };
  }

  @Post(APP_CONSTANTS.PATH.SIGNUP)
  signupApp(@Body() body: User): APIResponse {
    refreshDatabase();
    const fields = [body?.username, body?.password, body?.email];
    if (fields.every((field) => typeof field === 'string' && field)) {
      return this.authService.createUser(body);
    }
    logger.alert('Invalid input data format.');
    return {
      success: false,
      message: 'invalid input data format',
    };
  }
}
