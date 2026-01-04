import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    const x = 9 ;
    return 'Hello World!';
  }
}
