import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    const x = 10 ;
    return 'Hello World!';
  }
}
