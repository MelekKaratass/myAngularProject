import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NaviComponent } from './components/navi/navi.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CategoryComponent } from './components/category/category.component';
import { LoginComponent } from './components/login/login.component';
@Component({
    selector: 'app-root',
    imports: [RouterOutlet, NaviComponent, CategoryComponent, FormsModule, ReactiveFormsModule],
    templateUrl: './app.component.html',
    styleUrl: './app.component.css'
})
export class AppComponent {
  title: string = "northwind";
  user: string = "melek";
  isLoginPage = false;
  isRouterReady = false;

  onRouteActivate(component: object): void {
    this.isLoginPage = component instanceof LoginComponent;
    this.isRouterReady = true;
  }
}
