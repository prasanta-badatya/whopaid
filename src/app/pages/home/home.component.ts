import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { GroupService } from '../../services/group.service';
import { TripService } from '../../services/trip.service';
import { ThemeService } from '../../services/theme.service';
import { ThemeToggleComponent } from '../../components/theme-toggle/theme-toggle.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, ThemeToggleComponent],
  template: `
    <div class="min-h-screen bg-white flex flex-col pb-20">

      <!-- ═══ NAVBAR ═══ -->
      <header class="bg-white border-b border-gray-100 sticky top-0 z-30">
        <div class="max-w-6xl mx-auto px-4 sm:px-8 h-14 flex items-center gap-3">
          <div class="w-8 h-8 bg-brand-500 rounded-xl flex items-center justify-center shadow-sm">
            <svg viewBox="0 0 32 32" fill="none" class="w-5 h-5">
              <circle cx="16" cy="16" r="11" style="fill: rgb(var(--white))"/>
              <path d="M17.3 7 L13.4 16 L16.6 16 L14.7 25 L19.8 14.7 L16.6 14.7 Z" style="fill: rgb(var(--brand-700))"/>
            </svg>
          </div>
          <span class="text-base font-bold text-gray-900">WhoPaid</span>
          <span class="ml-auto hidden sm:inline text-xs text-gray-400 font-medium mr-3">Free · No signup · Offline</span>
          <app-theme-toggle class="ml-auto sm:ml-0"></app-theme-toggle>
        </div>
      </header>

      <!-- ═══ LOADING ═══ -->
      <div *ngIf="isLoading()" class="flex-1 flex items-center justify-center">
        <div class="w-10 h-10 border-4 border-brand-200 border-t-brand-500 rounded-full animate-spin"></div>
      </div>

      <!-- ═══ HERO ═══ -->
      <ng-container *ngIf="!isLoading()">
        <section class="flex-1 flex items-center bg-gradient-to-br from-white via-brand-50 to-indigo-50 overflow-hidden min-h-[calc(100vh-3.5rem-5rem)]">
          <div class="max-w-6xl mx-auto px-4 sm:px-8 w-full py-10 lg:py-0">
            <div class="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

              <!-- Left: Text -->
              <div class="text-center lg:text-left">
                <div class="inline-flex items-center gap-2 bg-brand-50 border border-brand-100 text-brand-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 anim-fade-up">
                  <span class="w-1.5 h-1.5 bg-brand-500 rounded-full animate-pulse"></span>
                  Smart Expense Splitter
                </div>

                <h1 class="text-4xl sm:text-5xl lg:text-[52px] font-bold text-gray-900 leading-tight mb-4 anim-fade-up anim-d1">
                  Bill Split Calculator for<br/>
                  <span class="text-brand-500">trips, rent &amp; roommates</span>
                </h1>

                <p class="text-lg text-gray-500 font-medium mb-6 anim-fade-up anim-d2">
                  "No more awkward money conversations<br class="hidden sm:block"/> with friends or flatmates."
                </p>

                <div class="flex flex-wrap gap-2 justify-center lg:justify-start mb-8 anim-fade-up anim-d3">
                  <span class="flex items-center gap-1.5 bg-white border border-gray-100 shadow-sm text-gray-600 text-xs font-semibold px-3 py-1.5 rounded-full">🏠 Room Rent</span>
                  <span class="flex items-center gap-1.5 bg-white border border-gray-100 shadow-sm text-gray-600 text-xs font-semibold px-3 py-1.5 rounded-full">🛒 Ration</span>
                  <span class="flex items-center gap-1.5 bg-white border border-gray-100 shadow-sm text-gray-600 text-xs font-semibold px-3 py-1.5 rounded-full">🥦 Vegetables</span>
                  <span class="flex items-center gap-1.5 bg-white border border-gray-100 shadow-sm text-gray-600 text-xs font-semibold px-3 py-1.5 rounded-full">✈️ Trip splits</span>
                </div>

                <p class="text-xs text-gray-400 font-medium text-center lg:text-left anim-fade-up anim-d4">
                  Free · No signup · Works offline · Use the menu below ↓
                </p>
              </div>

              <!-- Right: SVG Illustration -->
              <div class="flex justify-center anim-fade-right anim-d2">
                <div class="anim-float w-full max-w-md">
                  <svg viewBox="0 0 480 420" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                      <filter id="cs" x="-20%" y="-20%" width="140%" height="140%">
                        <feDropShadow dx="0" dy="8" stdDeviation="16" style="flood-color: rgb(var(--brand-500))" flood-opacity="0.14"/>
                      </filter>
                      <filter id="xs" x="-30%" y="-30%" width="160%" height="160%">
                        <feDropShadow dx="0" dy="4" stdDeviation="8" style="flood-color: rgb(var(--brand-500))" flood-opacity="0.10"/>
                      </filter>
                    </defs>
                    <ellipse cx="285" cy="215" rx="185" ry="180" style="fill: rgb(var(--brand-50))"/>
                    <circle cx="145" cy="110" r="75" style="fill: rgb(var(--brand-100))" opacity="0.45"/>
                    <circle cx="400" cy="330" r="55" style="fill: rgb(var(--brand-200))" opacity="0.25"/>
                    <rect x="10" y="158" width="118" height="56" rx="14" style="fill: rgb(var(--white))" filter="url(#xs)"/>
                    <circle cx="34" cy="186" r="14" style="fill: rgb(var(--brand-50))"/>
                    <text x="34" y="191" text-anchor="middle" style="fill: rgb(var(--brand-500))" font-size="10" font-weight="700" font-family="Inter,sans-serif">AM</text>
                    <text x="83" y="180" text-anchor="middle" style="fill: rgb(var(--gray-500))" font-size="10" font-family="Inter,sans-serif">Amit</text>
                    <text x="83" y="197" text-anchor="middle" style="fill: rgb(var(--brand-500))" font-size="13" font-weight="700" font-family="Inter,sans-serif">₹4,125</text>
                    <rect x="62" y="203" width="42" height="5" rx="2.5" style="fill: rgb(var(--brand-100))"/>
                    <rect x="352" y="158" width="118" height="56" rx="14" style="fill: rgb(var(--white))" filter="url(#xs)"/>
                    <circle cx="376" cy="186" r="14" style="fill: rgb(var(--brand-100))"/>
                    <text x="376" y="191" text-anchor="middle" style="fill: rgb(var(--brand-600))" font-size="10" font-weight="700" font-family="Inter,sans-serif">RJ</text>
                    <text x="421" y="180" text-anchor="middle" style="fill: rgb(var(--gray-500))" font-size="10" font-family="Inter,sans-serif">Rahul</text>
                    <text x="421" y="197" text-anchor="middle" style="fill: rgb(var(--brand-600))" font-size="13" font-weight="700" font-family="Inter,sans-serif">₹4,125</text>
                    <rect x="400" y="203" width="42" height="5" rx="2.5" style="fill: rgb(var(--brand-200))"/>
                    <rect x="126" y="52" width="228" height="272" rx="20" style="fill: rgb(var(--white))" filter="url(#cs)"/>
                    <rect x="126" y="52" width="228" height="64" rx="20" style="fill: rgb(var(--brand-500))"/>
                    <rect x="126" y="96" width="228" height="20" style="fill: rgb(var(--brand-500))"/>
                    <text x="240" y="79" text-anchor="middle" style="fill: rgb(var(--white))" font-size="11" font-family="Inter,sans-serif" opacity="0.75">Room 5 · May 2026</text>
                    <text x="240" y="101" text-anchor="middle" style="fill: rgb(var(--white))" font-size="15" font-weight="700" font-family="Inter,sans-serif">Expense Summary</text>
                    <text x="150" y="142" style="fill: rgb(var(--gray-400))" font-size="11" font-family="Inter,sans-serif">🏠 Room Rent</text>
                    <text x="336" y="142" text-anchor="end" style="fill: rgb(var(--gray-700))" font-size="11" font-weight="600" font-family="Inter,sans-serif">₹12,000</text>
                    <text x="150" y="166" style="fill: rgb(var(--gray-400))" font-size="11" font-family="Inter,sans-serif">🛒 Ration</text>
                    <text x="336" y="166" text-anchor="end" style="fill: rgb(var(--gray-700))" font-size="11" font-weight="600" font-family="Inter,sans-serif">₹3,000</text>
                    <text x="150" y="190" style="fill: rgb(var(--gray-400))" font-size="11" font-family="Inter,sans-serif">🥦 Vegetable</text>
                    <text x="336" y="190" text-anchor="end" style="fill: rgb(var(--gray-700))" font-size="11" font-weight="600" font-family="Inter,sans-serif">₹1,500</text>
                    <line x1="146" y1="208" x2="334" y2="208" style="stroke: rgb(var(--slate-100))" stroke-width="1.5"/>
                    <text x="150" y="232" style="fill: rgb(var(--gray-700))" font-size="12" font-weight="600" font-family="Inter,sans-serif">Grand Total</text>
                    <text x="336" y="232" text-anchor="end" style="fill: rgb(var(--brand-500))" font-size="16" font-weight="700" font-family="Inter,sans-serif">₹16,500</text>
                    <rect x="148" y="248" width="184" height="56" rx="12" style="fill: rgb(var(--brand-50))"/>
                    <text x="240" y="268" text-anchor="middle" style="fill: rgb(var(--brand-500))" font-size="11" font-family="Inter,sans-serif">Split among 4 members</text>
                    <text x="240" y="289" text-anchor="middle" style="fill: rgb(var(--brand-600))" font-size="14" font-weight="700" font-family="Inter,sans-serif">₹4,125 each  ÷</text>
                    <rect x="356" y="60" width="72" height="26" rx="13" style="fill: rgb(var(--brand-500))"/>
                    <text x="392" y="77" text-anchor="middle" style="fill: rgb(var(--white))" font-size="10" font-weight="600" font-family="Inter,sans-serif">🏠 Rent</text>
                    <rect x="10" y="290" width="86" height="26" rx="13" style="fill: rgb(var(--brand-400))"/>
                    <text x="53" y="307" text-anchor="middle" style="fill: rgb(var(--white))" font-size="10" font-weight="600" font-family="Inter,sans-serif">🛒 Ration</text>
                    <rect x="360" y="340" width="96" height="26" rx="13" style="fill: rgb(var(--brand-600))"/>
                    <text x="408" y="357" text-anchor="middle" style="fill: rgb(var(--white))" font-size="10" font-weight="600" font-family="Inter,sans-serif">🥦 Vegetable</text>
                    <circle cx="80" cy="76" r="9" style="fill: rgb(var(--brand-400))" opacity="0.28"/>
                    <circle cx="430" cy="118" r="7" style="fill: rgb(var(--brand-500))" opacity="0.20"/>
                    <circle cx="52" cy="356" r="8" style="fill: rgb(var(--brand-400))" opacity="0.22"/>
                    <circle cx="240" cy="36" r="5" style="fill: rgb(var(--brand-500))" opacity="0.30"/>
                    <circle cx="440" cy="270" r="10" style="fill: rgb(var(--brand-600))" opacity="0.15"/>
                  </svg>
                </div>
              </div>

            </div>
          </div>
        </section>

        <!-- ═══ WHAT CAN I DO? ═══ -->
        <section class="bg-gray-50 border-t border-gray-100 py-10">
          <div class="max-w-6xl mx-auto px-4 sm:px-8">
            <p class="text-xs font-semibold text-gray-400 uppercase tracking-widest text-center mb-6">What can WhoPaid do?</p>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">

              <!-- Quick Split -->
              <div class="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex flex-col gap-2">
                <div class="flex items-center gap-3">
                  <div class="w-11 h-11 bg-amber-400 rounded-xl flex items-center justify-center text-2xl shadow-sm flex-shrink-0">⚡</div>
                  <div>
                    <p class="font-bold text-gray-900">Quick Split</p>
                    <p class="text-xs text-amber-700 font-semibold">Done in 5 seconds · tap ⚡ below</p>
                  </div>
                </div>
                <ul class="space-y-1 text-xs text-gray-600 mt-1">
                  <li class="flex items-start gap-1.5"><span class="text-amber-500 font-bold mt-0.5">✓</span> Restaurant / café bills</li>
                  <li class="flex items-start gap-1.5"><span class="text-amber-500 font-bold mt-0.5">✓</span> One-time group purchases</li>
                  <li class="flex items-start gap-1.5"><span class="text-amber-500 font-bold mt-0.5">✓</span> Share via WhatsApp instantly</li>
                </ul>
              </div>

              <!-- Home Expenses -->
              <div class="bg-brand-50 border border-brand-100 rounded-2xl p-5 flex flex-col gap-2 cursor-pointer hover:border-brand-300 transition-colors" (click)="goToGroups()">
                <div class="flex items-center gap-3">
                  <div class="w-11 h-11 bg-brand-500 rounded-xl flex items-center justify-center text-2xl shadow-sm flex-shrink-0">📋</div>
                  <div>
                    <p class="font-bold text-gray-900">Home Expenses</p>
                    <p class="text-xs text-brand-600 font-semibold">Monthly roommate tracking</p>
                  </div>
                </div>
                <ul class="space-y-1 text-xs text-gray-600 mt-1">
                  <li class="flex items-start gap-1.5"><span class="text-brand-500 font-bold mt-0.5">✓</span> Rent + ration + vegetables</li>
                  <li class="flex items-start gap-1.5"><span class="text-brand-500 font-bold mt-0.5">✓</span> Equal or day-wise split</li>
                  <li class="flex items-start gap-1.5"><span class="text-brand-500 font-bold mt-0.5">✓</span> Mark paid, share as image</li>
                </ul>
              </div>

              <!-- Trip -->
              <div class="bg-indigo-50 border border-indigo-100 rounded-2xl p-5 flex flex-col gap-2 cursor-pointer hover:border-indigo-300 transition-colors" (click)="goToTrips()">
                <div class="flex items-center gap-3">
                  <div class="w-11 h-11 bg-indigo-500 rounded-xl flex items-center justify-center text-2xl shadow-sm flex-shrink-0">✈️</div>
                  <div>
                    <p class="font-bold text-gray-900">Trip Split</p>
                    <p class="text-xs text-indigo-600 font-semibold">Picnic, road trip, outing</p>
                  </div>
                </div>
                <ul class="space-y-1 text-xs text-gray-600 mt-1">
                  <li class="flex items-start gap-1.5"><span class="text-indigo-500 font-bold mt-0.5">✓</span> Multiple expenses, any payer</li>
                  <li class="flex items-start gap-1.5"><span class="text-indigo-500 font-bold mt-0.5">✓</span> Minimum transfers to settle</li>
                  <li class="flex items-start gap-1.5"><span class="text-indigo-500 font-bold mt-0.5">✓</span> Mark each payment done</li>
                </ul>
              </div>

            </div>
          </div>
        </section>

        <!--
          Links to the static SEO pages that sit beside the app. Plain <a href>,
          not routerLink: these are separate HTML files, so navigation must leave
          the SPA. Relative hrefs resolve against <base href>.
        -->
        <footer class="bg-white border-t border-gray-100 py-8">
          <div class="max-w-5xl mx-auto px-4 text-center">
            <p class="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">Guides &amp; calculators</p>
            <nav class="flex flex-wrap gap-x-6 gap-y-2 justify-center text-sm">
              <a href="rent-split-calculator/" class="text-brand-600 font-semibold hover:underline">Rent Split Calculator</a>
              <a href="trip-expense-splitter/" class="text-brand-600 font-semibold hover:underline">Trip Expense Splitter</a>
              <a href="splitwise-alternative/" class="text-brand-600 font-semibold hover:underline">Splitwise Alternative</a>
            </nav>
          </div>
        </footer>

      </ng-container>
    </div>
  `
})
export class HomeComponent {
  private router       = inject(Router);
  private groupService = inject(GroupService);
  private tripService  = inject(TripService);
  readonly theme     = inject(ThemeService);
  readonly groups    = this.groupService.groups;
  readonly trips     = this.tripService.trips;
  readonly isLoading = this.groupService.isLoading;

  goToNew(): void      { this.router.navigate(['/new']); }
  goToGroups(): void   { this.router.navigate(['/groups']); }
  goToNewTrip(): void  { this.router.navigate(['/trips/new']); }
  goToTrips(): void    { this.router.navigate(['/trips']); }
}
