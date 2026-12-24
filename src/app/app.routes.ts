import { Routes } from '@angular/router';
import { ProductComponent } from './components/product/product.component';
import { ProductAddComponent } from './components/product-add/product-add.component';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';

export const routes: Routes = [
    { path: "", pathMatch: "full", component: ProductComponent },
    { path: "login", component: LoginComponent },
    { path: "register", component: RegisterComponent },
    { path: "products", component: ProductComponent },
    { path: "products/add", component: ProductAddComponent },
    { path: "products/category/:categoryId", component: ProductComponent }

];
