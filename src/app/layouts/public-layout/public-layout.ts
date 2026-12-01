
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit
} from '@angular/core';

import {
  RouterOutlet
} from '@angular/router';

import {
  MatDialog
} from '@angular/material/dialog';

// import {
//   HelpDialogComponent
// } from '../../shared/dialogs/help-dialog/help-dialog.component';

import {
  ShellContextService
} from '../../core/shell/shell-context.service';
import {Header} from '../../shared/components/header/header';
import {Footer} from '../../shared/components/footer/footer';

@Component({
  imports: [
    RouterOutlet,
    Header,
    Footer,
    Header,
    Footer
  ],
  selector: 'ohfi-public-layout',
  styleUrl: './public-layout.css',
  templateUrl: './public-layout.html',
  changeDetection:
  ChangeDetectionStrategy.OnPush

})
export class PublicLayout

  implements OnInit {

  readonly shell =
    inject(ShellContextService);

  private readonly dialog =
    inject(MatDialog);

  ngOnInit(): void {

    this.shell.load()
      .subscribe();
  }

  openHelp(): void {

    // this.dialog.open(
    //   HelpDialogComponent,
    //   {
    //     data:
    //     this.shell.context()
    //       .helpDeskEmail
    //   }
    // );
  }
}

