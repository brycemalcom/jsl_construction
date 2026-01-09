"use client";

import { Container } from "@/components/ui/Container";

// BuildZoom Badge Component
function BuildZoomBadge() {
  return (
    <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg">
      <div className="flex items-center justify-center w-10 h-10 bg-white rounded-lg">
        <svg viewBox="0 0 40 40" className="w-8 h-8">
          <circle cx="20" cy="20" r="18" fill="#3B82F6" />
          <path d="M12 20 L18 26 L28 16" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <div className="text-white">
        <div className="text-[10px] font-medium opacity-80">★ Top 5</div>
        <div className="text-sm font-bold leading-tight">BUILDZOOM</div>
        <div className="text-[10px] font-medium opacity-80">2021</div>
      </div>
    </div>
  );
}

// Networx Badge Component
function NetworkxBadge() {
  return (
    <div className="flex items-center gap-3 px-4 py-3">
      <svg viewBox="0 0 60 50" className="w-14 h-12">
        <polygon points="30,5 55,45 5,45" fill="none" stroke="#0EA5E9" strokeWidth="3"/>
        <rect x="20" y="25" width="20" height="20" fill="none" stroke="#0EA5E9" strokeWidth="2"/>
        <rect x="26" y="32" width="8" height="13" fill="#0EA5E9"/>
      </svg>
      <div>
        <div className="text-xl font-bold text-sky-600 tracking-tight">NETWORX</div>
      </div>
    </div>
  );
}

// Google Reviews Badge Component  
function GoogleReviewsBadge() {
  return (
    <div className="flex items-center gap-3 px-4 py-3">
      <div className="flex items-center justify-center">
        <svg viewBox="0 0 24 24" className="w-10 h-10">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
        </svg>
      </div>
      <div>
        <div className="text-lg font-semibold text-gray-700">Google</div>
        <div className="text-sm text-gray-500">Reviews</div>
      </div>
    </div>
  );
}

const trustBadges = [
  {
    name: "BuildZoom",
    href: "https://www.buildzoom.com/contractor/jsl-construction-services",
    component: BuildZoomBadge,
  },
  {
    name: "Networx",
    href: "https://www.networx.com/c.jsl-construction-and-painting",
    component: NetworkxBadge,
  },
  {
    name: "Google Reviews",
    href: "https://www.google.com/search?hl=en-US&gl=us&q=JSL+Construction&ludocid=900019376610429473&lsig=AB86z5Xw02Cmv-P2icZhGDHxZQx6#lrd=0x80dcaf5c8d949e0d:0xc7d82dac1d54a21,1",
    component: GoogleReviewsBadge,
  },
];

export function TrustBadges() {
  return (
    <section className="py-12 bg-white border-t border-gray-100">
      <Container>
        <div className="text-center mb-8">
          <p className="text-sm font-medium text-jsl-gray uppercase tracking-wider">
            Trusted & Verified On
          </p>
        </div>
        <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10">
          {trustBadges.map((badge) => (
            <a
              key={badge.name}
              href={badge.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white rounded-xl border border-gray-200 hover:shadow-lg hover:border-gray-300 transition-all duration-300 hover:-translate-y-1"
            >
              <badge.component />
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}

