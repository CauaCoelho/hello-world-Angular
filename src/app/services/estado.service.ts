import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Estado } from '../models/estado.model';
import { Observable } from 'rxjs';


@Injectable({providedIn: 'root',})
export class EstadoService {

  private readonly api = 'http://localhost:8080/estados';

  constructor(
    private httpClient : HttpClient,
    ) {}

  findAll(): Observable<Estado[]>{
    return this.httpClient.get<Estado[]>(this.api);
  }

  findById(id: number): Observable<Estado> {
    // O mesmo que (this.api + "/" + id)
    return this.httpClient.get<Estado>(`${this.api}/${id}`); 
  }

  create(estado: Estado): Observable<Estado>{
    return this.httpClient.post<Estado>(this.api, estado);
  }

  update(estado: Estado): Observable<Estado>{
    if (!estado.id){
      throw new Error('Estado precisa de ID para atualização.');
    }
    else {

      return this.httpClient.put<Estado>(`${this.api}/${estado.id}`, estado);
      
    }
    
  }

  delete(id: number): Observable<void>{
    return this.httpClient.delete<void>(`${this.api}/${id}`);
  }
}
