import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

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

// Guards
import { AuthGuard } from './guards/auth-guard';
import { RoleGuard } from './guards/role-guard';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'login', component: Login },
  { path: 'register', component: Register },

  {
    path: 'employee/create-request',
    component: CreateRequest,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['Employee'] }
  },
  {
    path: 'employee/my-requests',
    component: MyRequests,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['Employee'] }
  },

  {
    path: 'admin/users',
    component: Users,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['Admin'] }
  },
  {
    path: 'admin/policy',
    component: Policy,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['Admin'] }
  },
  {
    path: 'admin/reports',
    component: Reports,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['Admin'] }
  },
  {
    path: 'admin/logs',
    component: AdminLogs,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['Admin'] }
  },

  {
    path: 'security/today',
    component: Today,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['Security'] }
  },
  {
    path: 'security/overstay',
    component: Overstay,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['Security'] }
  },
  {
    path: 'security/logs/:id',
    component: SecurityLogs,
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['Security'] }
  },

  { path: '**', redirectTo: 'login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
