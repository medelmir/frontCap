import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

export interface ReservationRequestDto {
  utilisateurId: number;
  boiteId: number;
  reservation: number;
}

export interface ReservationResponseDto {
  id: {
    utilisateurId: number;
    boiteId: number;
  };
  utilisateur: {
    id: number;
    nom: string;
    prenom: string;
    mail: string;
    username: string;
  };
  boite: {
    identifiant: number;
    nom: string;
    quantite: number;
    description?: string;
  };
  reservation: number;
}

@Injectable({
  providedIn: 'root'
})
export class ReservationService {
  private apiUrl = 'http://localhost:8080/reservations';

  constructor(private http: HttpClient) {}

  // methode pour récupérer toutes les réservations
  getAllReservations(): Observable<ReservationResponseDto[]> {
    return this.http.get<ReservationResponseDto[]>(this.apiUrl)
      .pipe(catchError(this.handleError));
  }

  // methode pour créer une nouvelle réservation
  createReservation(reservation: ReservationRequestDto): Observable<ReservationResponseDto> {
    return this.http.post<ReservationResponseDto>(this.apiUrl, reservation)
      .pipe(catchError(this.handleError));
  }

  // methode pour récupérer les réservations par ID utilisateur
  getReservationsByUserId(userId: number): Observable<ReservationResponseDto[]> {
    return this.http.get<ReservationResponseDto[]>(`${this.apiUrl}/user/${userId}`)
      .pipe(catchError(this.handleError));
  }

  // methode pour récupérer les réservations par ID boîte
  getReservationsByBoiteId(boiteId: number): Observable<ReservationResponseDto[]> {
    return this.http.get<ReservationResponseDto[]>(`${this.apiUrl}/boite/${boiteId}`)
      .pipe(catchError(this.handleError));
  }

     //gestion des erreurs HTTP
    private handleError(error: HttpErrorResponse) {
        let errorMessage = 'Une erreur inconnue est survenue !';
        if (error.error instanceof ErrorEvent) {
            errorMessage = `Erreur côté client : ${error.error.message}`;
        } else {
            if (error.status === 404){
                errorMessage = 'Boîte non trouvée.';
            }
            else if (error.status === 400){
                errorMessage = 'Requête invalide.';
            }
            else {
                errorMessage = `Erreur côté serveur : ${error.status}, message: ${error.message}`;
            }
        }
        return throwError(errorMessage);
    }
}