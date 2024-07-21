import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { ConfigService } from './config.service';
import { ProfikitUrls } from '../models/profikit-urls.model';
import { AddLinksRequest } from '../models/add-links.model';
import { ScrapeAndParseLinkRequest } from '../models/scrape-and-parse-link.model';
import { AddCompetitorLinksRequest } from '../models/add-competitor-links.model';

@Injectable({
  providedIn: 'root',
})
export class LinksService {
  private urls: ProfikitUrls;

  constructor(private http: HttpClient, private configService: ConfigService) {
    this.urls = configService.getUrls();
  }

  addLinks(addLinksRequest: AddLinksRequest): Observable<boolean> {
    const formData = new FormData();

    formData.append(
      'ManualLinks',
      JSON.stringify(addLinksRequest.manualLinks || [])
    );
    if (addLinksRequest.file) {
      formData.append('File', addLinksRequest.file, addLinksRequest.file.name);
    }
    formData.append('ProfileId', addLinksRequest.profileId);

    return this.http.post(`${this.urls.addLinks}`, formData).pipe(
      map((res) => {
        console.log(res);
        return true;
      })
    );
  }

  addCompetitorLinks(
    addLinksRequest: AddCompetitorLinksRequest
  ): Observable<boolean> {
    return this.http
      .post(`${this.urls.addCompetitorLinks}`, addLinksRequest)
      .pipe(
        map((res) => {
          console.log(res);
          return true;
        })
      );
  }

  scrapeAndParseLink(
    scrapeAndParseLinkRequest: ScrapeAndParseLinkRequest
  ): Observable<boolean> {
    return this.http
      .post(`${this.urls.scrapeAndParseLink}`, scrapeAndParseLinkRequest)
      .pipe(
        map((res) => {
          console.log(res);
          return true;
        })
      );
  }

  addMyStore(url: string): Observable<boolean> {
    return this.http.post(`${this.urls.addMyStore}`, { url }).pipe(
      map((res) => {
        console.log(res);
        return true;
      })
    );
  }

  addCompetitorStore(url: string): Observable<boolean> {
    return this.http.post(`${this.urls.addCompetitor}`, { url }).pipe(
      map((res) => {
        console.log(res);
        return true;
      })
    );
  }
}
