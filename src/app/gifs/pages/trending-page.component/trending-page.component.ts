import { AfterViewInit, ChangeDetectionStrategy, Component, computed, ElementRef, inject, signal, viewChild } from '@angular/core';
import { GifsListComponent } from '../../components/gifs-list.component/gifs-list.component';
import { GifService } from '../../services/gif.service';
import { ScrollStateService } from '../../../shared/services/scroll-state.service';

@Component({
  selector: 'app-trading-page.component',
  templateUrl: './trending-page.component.html',
})
export default class TradingPageComponent implements AfterViewInit{

  //gifs = computed(()=>this.gifServie.trendingGif);
  gifServie = inject(GifService);
  scrolDivRef = viewChild<ElementRef<HTMLDivElement>>('groupDiv');
  scrollStateService = inject(ScrollStateService);

  ngAfterViewInit(): void {
   const scrollDiv = this.scrolDivRef()?.nativeElement;

    if(!scrollDiv) return;

    scrollDiv.scrollTop = this.scrollStateService.trendingScrollState()
  }

  onScroll(event: Event) {
    const scrollDiv = this.scrolDivRef()?.nativeElement;
    if (!scrollDiv) return;

    const scrollTop = scrollDiv.scrollTop;
    const clientHeight = scrollDiv.clientHeight;
    const scrollHeight = scrollDiv.scrollHeight;

    // console.log({ scrollTotal: scrollTop + clientHeight, scrollHeight });
    const isAtBottom = scrollTop + clientHeight + 300 >= scrollHeight;
    this.scrollStateService.trendingScrollState.set(scrollTop);

    if (isAtBottom) {
      this.gifServie.loadTrendingGifs();
    }

  }

}

