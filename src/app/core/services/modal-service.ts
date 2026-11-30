import { inject, Type } from '@angular/core';
import { Service } from '@angular/core';
import { Dialog, DialogRef } from '@angular/cdk/dialog';

export type ModalSize = 'small' | 'medium' | 'large';

const MODAL_WIDTHS: Record<ModalSize, string> = {
  small: '400px',
  medium: '600px',
  large: '900px',
};

@Service()
export class ModalService {
  private readonly dialog = inject(Dialog);

  open<TComponent, TData = unknown, TResult = unknown>(
    component: Type<TComponent>,
    options: { size?: ModalSize; data?: TData } = {}
  ): DialogRef<TResult, TComponent> {
    const size = options.size ?? 'medium';

    return this.dialog.open<TResult, TData, TComponent>(component, {
      width: MODAL_WIDTHS[size],
      data: options.data,
      panelClass: ['custom-modal-panel', `modal-${size}`],
    });
  }
}
