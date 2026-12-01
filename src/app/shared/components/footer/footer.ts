
import {
  ChangeDetectionStrategy,
  Component,
  input
} from '@angular/core';


@Component({
  imports: [],
  selector: 'ohfi-footer',
  styleUrl: './footer.css',
  templateUrl: './footer.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Footer {
  readonly messages =
    input<string[]>([]);

  readonly version =
    input('');

  readonly currentYear =
    new Date().getFullYear();
}
