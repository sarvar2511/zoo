import { Body, Controller, Get, Param, Post, Query, Req } from '@nestjs/common';
import { DogService } from './dog.service';
import type { Request } from 'express';

//LocalHost:3000/dog/greet

@Controller('dog')
export class DogController {
  constructor(private readonly dogService: DogService) {}

  @Get()
  public getHello(): string {
    return this.dogService.getHello();
  }

  @Get('greet/:id')
  public introduce(@Param() params: string, @Query() query: any): string {
    console.log('params', params);
    console.log('query', query);

    // console.log('params', request.params);
    // console.log('query', request.query);
    return this.dogService.introduce();
  }

  @Post('edit')
  public modifyDetail(@Body() body: any): string {
    console.log('body', body);

    return this.dogService.modifyDetail();
  }
}
