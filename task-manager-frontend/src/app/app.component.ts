import { Component } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule, MatToolbarModule, MatButtonModule],
  templateUrl: './app.component.html',
})
export class AppComponent {
  constructor(private router: Router) {}

  logout() {
    localStorage.removeItem("token");
    this.router.navigate(['/login']);
  }
}
