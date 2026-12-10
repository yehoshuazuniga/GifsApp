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


  private http = inject(HttpClient);
  trendingGif = signal<Gif[]>([]);
  trendingGifLoading = signal(true);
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
    this.http.get<GiphyResponse>(`${environment.giphyURL}/gifs/trending`, {
      params: {
        api_key: environment.giphyApiKey,
        limit: 20
      }
    }).subscribe(resp => {
      const gifs = GifMapper.mapGiphyItemsToGifArray(resp.data);
      this.trendingGif.set(gifs);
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
