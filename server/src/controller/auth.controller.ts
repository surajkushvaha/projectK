import { Body, Controller, Post } from '@nestjs/common';
import { APP_CONSTANTS } from 'src/constants/app.constants';
import { APIResponse, User } from 'src/interface/dbinterface';
import { refreshDatabase } from 'src/middleware/common';
import { logger } from 'src/middleware/logger';
import { AuthService } from 'src/services/auth.service';

@Controller()
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post(APP_CONSTANTS.PATH.LOGIN)
  loginApp(@Body() body: any): APIResponse {
    if (body.email && body.password) {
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
    if (body.username && body.password && body.email) {
      return this.authService.createUser(body);
    }
    logger.alert('Invalid input data format.');
    return {
      success: false,
      message: 'invalid input data format',
    };
  }
}
