import { Injectable } from '@nestjs/common';
//Dog schema model boladi

@Injectable()
export class DogService {
  public getHello(): string {
    return 'wow wow';
  }

  public introduce(): string {
    return 'My name is REX';
  }

  public modifyDetail(): string {
    return 'modifyDetail modifyDetail modifyDetail modifyDetail';
  }
}
