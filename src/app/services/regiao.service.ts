import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { Regiao } from "../models/regiao.model";
import { Injectable } from "@angular/core";

@Injectable({
    providedIn: 'root'
})
export class RegiaoService {
    private api = 'https://localhost:8080/regioes'

    constructor(private httpClient : HttpClient) {}

    getRegioes(): Observable<Regiao[]>{
        return this.httpClient.get<Regiao[]>(this.api);
    }


    buscarPorId(id: string): Observable<Regiao> {
        return this.httpClient.get<Regiao>(`${this.api}/{id}`);
    }

}

