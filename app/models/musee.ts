import { Commentaire } from "./commentaire"
export interface Musee {
    id:string
    nom:string
    localisation:string
    photo : string
    dateOuverture : Date
    open:Boolean;
    prixEntree : number
    Comments:Commentaire[]
}

