import { HttpClient } from '@angular/common/http';
import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { environment } from '../../../environments/environment.development';
import { GiphyResponse } from '../interfaces/giphy.interfaces';
import { Gif } from '../interfaces/gif.interface';
import { GifMapper } from '../mapper/gif.mapper';
import {  tap, map } from 'rxjs';

const GIF_KEY='gifs';
const loadFronLocaleStorage=()=>{
  const gifsFromLocalStorage = localStorage.getItem(GIF_KEY) ?? '{}'; //Record<string, gifs[]>
  const gifs = JSON.parse(gifsFromLocalStorage);
  console.log(gifs);
  return gifs;

}

@Injectable({
  providedIn: 'root',
})
export class GifService {

  private trendingPage = signal(0);
  private http = inject(HttpClient);
  trendingGif = signal<Gif[]>([]);
  trendingGifGroup = computed<Gif[][]>(() => {
    const groups = [];
    for (let i = 0; i < this.trendingGif().length; i += 3) {
      groups.push(this.trendingGif().slice(i, i + 3));
    }

    return groups; //[ [g1,g2,g3],[g4,g5]]
  });
  trendingGifLoading = signal(false);
  searchHistory = signal<Record<string, Gif[]>>(loadFronLocaleStorage());
  searchhistoryKeys = computed(() => Object.keys(this.searchHistory()));
  saveGifsToLocaleStorage = effect(()=>{
    const historyString = JSON.stringify(this.searchHistory());
    localStorage.setItem(GIF_KEY, historyString)
  })

  constructor() {
    this.loadTrendingGifs();
    console.log("creado")
  }

  loadTrendingGifs() {

    if(this.trendingGifLoading())return;
    this.trendingGifLoading.set(true);

    this.http.get<GiphyResponse>(`${environment.giphyURL}/gifs/trending`, {
      params: {
        api_key: environment.giphyApiKey,
        limit: 20,
        offset:this.trendingPage()*20,
      }
    }).subscribe(resp => {
      const gifs = GifMapper.mapGiphyItemsToGifArray(resp.data);
      this.trendingGif.update(cgifs=>[
        ...cgifs, ...gifs
      ]);
      this.trendingPage.update(c=>c+1);
      this.trendingGifLoading.set(false);
      console.log({ gifs })

    })

  }

  searchGifs(query: string) {


    return this.http.get<GiphyResponse>(`${environment.giphyURL}/gifs/search`, {
      params: {
        api_key: environment.giphyApiKey,
        limit: 20,
        q: query
      }
    }).pipe(
      map(({ data }) => data),
      map((items) => GifMapper.mapGiphyItemsToGifArray(items)),
      //historial
      tap((items1) => {
        this.searchHistory.update((history) => ({
          ...history,
          [query.toLocaleLowerCase()]: items1
        }))
      })

    );
    /** .subscribe(resp => {
      const gifs = GifMapper.mapGiphyItemsToGifArray(resp.data);
  
      console.log({search: gifs })
    })
    */
  }

  getHistoryGifs(query: string): Gif[] {
    return this.searchHistory()[query] ?? [];
  }
}
