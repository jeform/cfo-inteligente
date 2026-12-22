import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { EntriesService, EntryResponse } from './entries.service';
import { parseEntryFilters, parseEntryInput } from './entries.validation';

@Controller('entries')
export class EntriesController {
  constructor(private readonly entries: EntriesService) {}

  @Post()
  create(@Body() body: unknown): Promise<EntryResponse> {
    return this.entries.create(parseEntryInput(body));
  }

  @Get()
  list(
    @Query() query: Record<string, unknown>,
  ): Promise<EntryResponse[]> {
    return this.entries.list(parseEntryFilters(query));
  }

  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() body: unknown,
  ): Promise<EntryResponse> {
    return this.entries.update(id, parseEntryInput(body));
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseUUIDPipe) id: string): Promise<void> {
    return this.entries.remove(id);
  }
}
