import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { FilesService } from '../services/files.service';

@Controller('files')
export class FilesController {
  constructor(private readonly fileService: FilesService) {}

  @Get()
  getAll() {
    return this.fileService.getAll();
  }

  @Get(':id')
  getOne(@Param('id', ParseIntPipe) id: number) {
    return this.fileService.getOne(id);
  }
}
