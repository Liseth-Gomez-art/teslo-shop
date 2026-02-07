import { Component, computed, input, linkedSignal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-paginations',
  imports: [RouterLink],
  templateUrl: './paginations.component.html',
})
export class PaginationsComponent {
 pages= input(0);
 currentPages = input<number>(1);

 activatePage = linkedSignal(this.currentPages);

 getPageList = computed(() => {
  return Array.from({length: this.pages()}, (_,i) => i + 1);
 })
}
