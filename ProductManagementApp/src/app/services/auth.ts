import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { BehaviorSubject, Observable, tap } from "rxjs";
import { Router } from "@angular/router";

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  username: string;
  email: string;
}

@Injectable({
  providedIn: "root",
})
export class AuthService {
  private apiUrl = "http://localhost:5000/api/auth";

  private currentUserSubject: BehaviorSubject<AuthResponse | null>;
  public currentUser$: Observable<AuthResponse | null>;

  constructor(private http: HttpClient, private router: Router) {
    let storedUser: AuthResponse | null = null;

    try {
      const data = localStorage.getItem("currentUser");
      const raw = data ? JSON.parse(data) : null;
      // Normalize legacy PascalCase keys (Token, Username, Email) to camelCase
      if (raw && (raw.Token || raw.Username || raw.Email)) {
        storedUser = {
          token: raw.token ?? raw.Token,
          username: raw.username ?? raw.Username,
          email: raw.email ?? raw.Email,
        } as AuthResponse;
        localStorage.setItem("currentUser", JSON.stringify(storedUser));
      } else {
        storedUser = raw;
      }
    } catch {
      localStorage.removeItem("currentUser");
    }

    this.currentUserSubject = new BehaviorSubject<AuthResponse | null>(
      storedUser
    );
    this.currentUser$ = this.currentUserSubject.asObservable();
  }

  get currentUserValue(): AuthResponse | null {
    return this.currentUserSubject.value;
  }

  getToken(): string | null {
    const user: any = this.currentUserValue as any;
    return user?.token ?? user?.Token ?? null;
  }

  isLoggedIn(): boolean {
    return !!this.currentUserValue;
  }

  register(data: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/register`, data).pipe(
      tap((response) => {
        this.setSession(response);
      })
    );
  }

  login(data: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, data).pipe(
      tap((response) => {
        this.setSession(response);
      })
    );
  }

  logout(): void {
    localStorage.removeItem("currentUser");
    this.currentUserSubject.next(null);
    this.router.navigate(["/login"]);
  }

  private setSession(authResponse: AuthResponse): void {
    // Ensure we always store camelCase keys
    const normalized: AuthResponse = {
      token: (authResponse as any).token ?? (authResponse as any).Token,
      username:
        (authResponse as any).username ?? (authResponse as any).Username,
      email: (authResponse as any).email ?? (authResponse as any).Email,
    } as AuthResponse;

    localStorage.setItem("currentUser", JSON.stringify(normalized));
    this.currentUserSubject.next(normalized);
  }
}
