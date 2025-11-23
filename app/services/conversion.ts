import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Conversion {
  http: HttpClient=inject(HttpClient);
  convert(from:string, to:string, amount:number):Observable<any>{ 
const url = 'https://currency-converter18.p.rapidapi.com/api/v1/convert';
let params= new HttpParams(); 
params= params.append('from', from); 
params= params.append('to', to); 
params= params.append('amount', amount); 
const headers : HttpHeaders = new HttpHeaders({ 
'X-RapidAPI-Key': '1954570fbcmshc19baf073d01786p166cdbjsnd90fca518d0b', 
'X-RapidAPI-Host': 'currency-converter18.p.rapidapi.com' 
}) 
return this.http.get<any>(url, {headers:headers, params: params}); 
}
getSupportedCurrencies(): Observable<any>{ 
const URL ='https://currencyconverter18.p.rapidapi.com/api/v1/supportedCurrencies'; 
const headers: HttpHeaders = new HttpHeaders({ 
'X-RapidAPI-Key': '1954570fbcmshc19baf073d01786p166cdbjsnd90fca518d0b', 
'X-RapidAPI-Host': 'currency-converter18.p.rapidapi.com' 
})     
return this.http.get<any>(URL,{headers: headers});   
} 
}
