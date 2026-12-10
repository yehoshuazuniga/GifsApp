import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { GifsListComponent } from '../../components/gifs-list.component/gifs-list.component';
import { GifService } from '../../services/gif.service';

@Component({
  selector: 'app-trading-page.component',
  imports: [GifsListComponent],
  templateUrl: './trending-page.component.html',
})
export default class  TradingPageComponent {
    //gifs = computed(()=>this.gifServie.trendingGif);
    gifServie = inject(GifService);

}

