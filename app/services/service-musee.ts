import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable, of } from 'rxjs';
import { Musee } from '../models/musee';
 
@Injectable({
  providedIn: 'root',
})
export class ServiceMusee{
   private readonly http:HttpClient=inject(HttpClient);
url="http://localhost:3000/musees";
  public getMusee():Observable<Musee[]>{
   return this.http.get<Musee[]>(this.url);

  }
  
   getMuseeById(id: string): Observable<Musee | undefined> {
  return this.getMusee().pipe(
    map((musees: Musee[]) => musees.find(m => String(m.id) === id))
  );
  }
  public chercher(nom: string, localisation: string) {
  return this.getMusee().pipe(
    map((musee) =>
      musee.filter(m =>
        m.nom.toLowerCase().includes(nom.toLowerCase()) &&
        m.localisation.toLowerCase().includes(localisation.toLowerCase())
      )
    )
  );
}
 ajouter(m: Musee): Observable<Musee> {
    return this.http.post<Musee>(this.url, m);
  }

  miseAjour(m: Musee): Observable<Musee> {
    return this.http.put<Musee>(`${this.url}/${m.id}`, m);
  }

  supprimer(id: string): Observable<any> {
    return this.http.delete(`${this.url}/${id}`);
  }
}


