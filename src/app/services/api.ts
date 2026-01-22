import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environments';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private base = environment.apiBaseUrl;

  constructor(private http: HttpClient) {}

  // EMPLOYEE
  createVisitor(body: any) {
    return this.http.post(`${this.base}/api/visitor-requests`, body);
  }

  myRequests() {
    return this.http.get(`${this.base}/api/visitor-requests/mine`);
  }

  cancelRequest(id: string, reason?: string) {
    return this.http.post(
      `${this.base}/api/visitor-requests/${id}/cancel`,
      reason || ''
    );
  }

  // ADMIN / SECURITY
  pendingApprovals() {
    return this.http.get(`${this.base}/api/approvals/pending`);
  }

  decideApproval(id: string, body: any) {
    return this.http.post(`${this.base}/api/approvals/${id}/decide`, body);
  }

  // ADMIN
  users() {
    return this.http.get(`${this.base}/api/admin/users`);
  }

  getPolicy() {
    return this.http.get(`${this.base}/api/policies`);
  }

  updatePolicy(body: any) {
    return this.http.put(`${this.base}/api/policies`, body);
  }

  blacklist() {
    return this.http.get(`${this.base}/api/policies/blacklist`);
  }

  addBlacklist(body: any) {
    return this.http.post(`${this.base}/api/policies/blacklist`, body);
  }

  dailyReport(day?: string) {
    return this.http.get(`${this.base}/api/reports/daily`, {
      params: day ? { dayUtc: day } : {}
    });
  }

  monthlyReport(year: number, month: number) {
    return this.http.get(`${this.base}/api/reports/monthly`, {
      params: { year, month }
    });
  }

  // SECURITY
  todayVisits() {
    return this.http.get(`${this.base}/api/security/today`);
  }

  checkIn(id: string) {
    return this.http.post(`${this.base}/api/security/check-in`, {
      visitorRequestId: id
    });
  }

  checkOut(id: string) {
    return this.http.post(`${this.base}/api/security/check-out`, {
      visitorRequestId: id
    });
  }

  overstayAlerts() {
    return this.http.get(`${this.base}/api/security/overstay`);
  }
}
