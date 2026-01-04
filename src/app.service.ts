import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    const x = 8 ;
    return 'Hello World!';
  }
}
