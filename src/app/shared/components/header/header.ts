
import {
  ChangeDetectionStrategy,
  Component,
  input,
  output
} from '@angular/core';

import { RouterLink } from '@angular/router';

import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import {
  ShellContext
} from '../../../core/shell/shell.models';
import {NgOptimizedImage} from '@angular/common';

@Component({
  imports: [
    RouterLink,
    MatButtonModule,
    MatIconModule,
    NgOptimizedImage
  ],
  selector: 'ohfi-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Header {
  readonly context =
    input.required<ShellContext>();

  readonly showIdentity =
    input(false);

  readonly help =
    output<void>();
}
