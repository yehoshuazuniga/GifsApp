import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { GifsListItemComponent } from '../gifs-list-item.component/gifs-list-item.component';

@Component({
  selector: 'gifs-list',
  imports: [GifsListItemComponent],
  templateUrl: './gifs-list.component.html',
})
export class GifsListComponent {

    gifs = input.required<string[]>();
}
