import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  ContentChild,
  input,
  output,
  TemplateRef,
} from '@angular/core';

@Component({
  selector: 'app-card',
  template: `
    <div
      class="flex w-fit flex-col gap-3 rounded-md border-2 border-black p-4"
      [class]="customClass()">
      <img [src]="image()" width="200" height="200" alt="" />

      <section>
        @for (item of list(); track item) {
          <ng-container
            [ngTemplateOutlet]="rowTemplate"
            [ngTemplateOutletContext]="{ $implicit: item }"></ng-container>
        }
      </section>

      <button
        class="rounded-sm border border-blue-500 bg-blue-300 p-2"
        (click)="addNewItem()">
        Add
      </button>
    </div>
  `,
  imports: [NgTemplateOutlet],
})
export class CardComponent {
  readonly list = input<any[] | null>(null);
  readonly customClass = input('');
  newItemSignal = output();
  readonly image = input('');

  @ContentChild('rowRef', { read: TemplateRef })
  rowTemplate!: TemplateRef<any>;

  deleteId = output<number>();

  addNewItem() {
    this.newItemSignal.emit();
  }
}
