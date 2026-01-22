import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';

import { AppRoutingModule } from './app-routing-module';

// Root
import { App } from './app';

// Shared
import { Navbar } from './shared/navbar/navbar';

// Auth
import { Login } from './auth/login/login';
import { Register } from './auth/register/register';

// Employee
import { CreateRequest } from './employee/create-request/create-request';
import { MyRequests } from './employee/my-requests/my-requests';

// Admin
import { Users } from './admin/users/users';
import { Policy } from './admin/policy/policy';
import { Reports } from './admin/reports/reports';
import { Logs as AdminLogs } from './admin/logs/logs';

// Security
import { Today } from './security/today/today';
import { Overstay } from './security/overstay/overstay';
import { Logs as SecurityLogs } from './security/logs/logs';

// Interceptor
import { AuthInterceptor } from './services/auth.interceptor';

@NgModule({
  declarations: [
    App,
    Navbar,

    Login,
    Register,

    CreateRequest,
    MyRequests,

    Users,
    Policy,
    Reports,
    AdminLogs,

    Today,
    Overstay,
    SecurityLogs
  ],
  imports: [
    BrowserModule,
    CommonModule,
    FormsModule,
    HttpClientModule,
    AppRoutingModule
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }
  ],
  bootstrap: [App]
})
export class AppModule {}
