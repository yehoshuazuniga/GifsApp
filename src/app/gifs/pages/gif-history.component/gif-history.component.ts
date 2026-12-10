import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import {toSignal} from '@angular/core/rxjs-interop'
import { map } from 'rxjs';
import { GifService } from '../../services/gif.service';
import { GifsListComponent } from '../../components/gifs-list.component/gifs-list.component';

@Component({
  selector: 'app-gif-history.component',
  imports: [GifsListComponent],
  templateUrl: './gif-history.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class GifHistoryComponent {

   gifService = inject(GifService);
  query = toSignal(inject(ActivatedRoute).params.pipe(
    map(params=>params['query'])
  ));

  gifsByKey = computed(()=>{
    return this.gifService.getHistoryGifs(this.query());
  })

}
