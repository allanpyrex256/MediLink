"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { CSSProperties, ElementType } from "react";
import { useEffect, useState } from "react";
import {
  Activity,
  Bell,
  Building2,
  CalendarCheck,
  ChevronDown,
  ClipboardList,
  CreditCard,
  FlaskConical,
  Home,
  LineChart,
  LogIn,
  LogOut,
  Menu,
  Package,
  Pill,
  ReceiptText,
  Settings,
  ShieldCheck,
  ShoppingCart,
  Stethoscope,
  Users,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { AuthTabScope } from "@/components/auth/auth-tab-scope";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { createSupabaseBrowserClient, hasSupabaseConfig } from "@/lib/supabase/client";
import { getOrCreateAuthTabId, withAuthTabParam } from "@/lib/supabase/session-scope";
import { dashboardRole, dashboardRoleLabel } from "@/lib/rbac";
import type { PricingDemoKey } from "@/lib/demo-session";
import { tenantBranding } from "@/lib/tenant-branding";
import type { AppUser, Tenant } from "@/lib/types";
import { cn, initials } from "@/lib/utils";

type NavigationItem = {
  href: string;
  label: string;
  icon: ElementType;
};

const ownerNavigation: NavigationItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: Home },
  { href: "/dashboard/patients", label: "Patients", icon: Users },
  { href: "/dashboard/appointments", label: "Appointments", icon: CalendarCheck },
  { href: "/dashboard/consultations", label: "Consultations", icon: Stethoscope },
  { href: "/dashboard/prescriptions", label: "Prescriptions", icon: ClipboardList },
  { href: "/dashboard/pharmacy", label: "Pharmacy", icon: Pill },
  { href: "/dashboard/labs", label: "Laboratory", icon: FlaskConical },
  { href: "/dashboard/billing", label: "Billing", icon: ReceiptText },
  { href: "/dashboard/inventory", label: "Inventory", icon: Package },
  { href: "/dashboard/staff", label: "Staff", icon: ShieldCheck },
  { href: "/dashboard/reports", label: "Reports", icon: LineChart },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

const sellerNavigation: NavigationItem[] = [
  { href: "/dashboard/sales", label: "Sales", icon: ShoppingCart },
  { href: "/dashboard/open-shift", label: "Open Shift", icon: LogIn },
  { href: "/dashboard/close-shift", label: "Close Shift", icon: LogOut },
];

const pharmacistNavigation: NavigationItem[] = [
  { href: "/dashboard/inventory", label: "Inventory", icon: Package },
  { href: "/dashboard/expiry-alerts", label: "Expiry", icon: Pill },
  { href: "/dashboard/prescriptions", label: "Prescriptions", icon: ClipboardList },
];

const planDemoNavigation: Record<PricingDemoKey, NavigationItem[]> = {
  "starter-clinic": [
    { href: "/dashboard", label: "Overview", icon: Home },
    { href: "/dashboard/patients", label: "Patient records", icon: Users },
    { href: "/dashboard/appointments", label: "Appointments", icon: CalendarCheck },
    { href: "/dashboard/billing", label: "Basic billing", icon: ReceiptText },
    { href: "/dashboard/reports", label: "Monthly reports", icon: LineChart },
  ],
  "pharmacy-plan": [
    { href: "/dashboard", label: "Overview", icon: Home },
    { href: "/dashboard/inventory", label: "Inventory", icon: Package },
    { href: "/dashboard/expiry-alerts", label: "Expiry alerts", icon: Pill },
    { href: "/dashboard/prescriptions", label: "Prescriptions", icon: ClipboardList },
    { href: "/dashboard/sales", label: "Daily sales & receipts", icon: ShoppingCart },
    { href: "/dashboard/reports", label: "Sales reports", icon: LineChart },
  ],
  "dentistry-plan": [
    { href: "/dashboard", label: "Overview", icon: Home },
    { href: "/dashboard/appointments", label: "Dental appointments", icon: CalendarCheck },
    { href: "/dashboard/consultations", label: "Treatment notes", icon: Stethoscope },
    { href: "/dashboard/patients", label: "Patient records", icon: Users },
    { href: "/dashboard/billing", label: "Billing reminders", icon: ReceiptText },
  ],
  "growing-clinic": [
    { href: "/dashboard", label: "Overview", icon: Home },
    { href: "/dashboard/patients", label: "Patients", icon: Users },
    { href: "/dashboard/appointments", label: "Appointments", icon: CalendarCheck },
    { href: "/dashboard/staff", label: "Staff access", icon: ShieldCheck },
    { href: "/dashboard/billing", label: "Payments", icon: ReceiptText },
    { href: "/dashboard/inventory", label: "Stock alerts", icon: Package },
    { href: "/dashboard/reports", label: "Daily reports", icon: LineChart },
  ],
  "hospital-plan": [
    { href: "/dashboard", label: "Overview", icon: Home },
    { href: "/dashboard/admissions", label: "Admissions", icon: Building2 },
    { href: "/dashboard/labs", label: "Laboratory", icon: FlaskConical },
    { href: "/dashboard/pharmacy", label: "Pharmacy operations", icon: Pill },
    { href: "/dashboard/patients", label: "Patients", icon: Users },
    { href: "/dashboard/staff", label: "Staff", icon: ShieldCheck },
    { href: "/dashboard/reports", label: "Advanced reports", icon: LineChart },
  ],
};

const platformNavigation: NavigationItem[] = [
  { href: "/super-admin", label: "Dashboard", icon: Home },
  { href: "/super-admin/hospitals", label: "Hospitals", icon: Building2 },
  { href: "/super-admin/clinics", label: "Clinics", icon: Users },
  { href: "/super-admin/dentistry", label: "Dentistry", icon: Stethoscope },
  { href: "/super-admin/pharmacies", label: "Pharmacies", icon: Pill },
  { href: "/super-admin/subscriptions", label: "Subscriptions", icon: ReceiptText },
  { href: "/super-admin/revenue", label: "Revenue", icon: LineChart },
  { href: "/super-admin/payments", label: "Payments", icon: CreditCard },
  { href: "/super-admin/support", label: "Support Tickets", icon: Users },
  { href: "/super-admin/plans", label: "Plans", icon: ReceiptText },
  { href: "/super-admin/analytics", label: "Analytics", icon: Activity },
  { href: "/super-admin/settings", label: "Settings", icon: Settings },
];

export function AppShell({
  tenant,
  user,
  notificationCount = 0,
  isDemoSession = false,
  demoPlan,
  children,
}: {
  tenant: Tenant;
  user: AppUser;
  notificationCount?: number;
  isDemoSession?: boolean;
  demoPlan?: PricingDemoKey;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopSidebarOpen, setDesktopSidebarOpen] = useState(true);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [quickActionsOpen, setQuickActionsOpen] = useState(false);
  const [authTabId, setAuthTabId] = useState<string | null>(null);
  const [demoActionError, setDemoActionError] = useState<string | null>(null);
  const brand = tenantBranding(tenant);
  const shellColor = user.is_platform_admin ? "#7c3aed" : brand.primaryColor;
  const normalizedRole = dashboardRole(user.role);
  const roleLabel = user.is_platform_admin ? "SaaS Owner" : dashboardRoleLabel(user.role);
  const roleNavigation =
    normalizedRole === "owner"
      ? ownerNavigation
      : normalizedRole === "seller"
        ? sellerNavigation
        : pharmacistNavigation;
  const navigation = user.is_platform_admin
    ? platformNavigation
    : demoPlan && normalizedRole === "owner"
      ? planDemoNavigation[demoPlan]
      : roleNavigation;
  const quickActions = user.is_platform_admin
    ? [
        { href: "/super-admin/hospitals", label: "Manage hospitals", icon: Building2 },
        { href: "/super-admin/clinics", label: "Manage clinics", icon: Users },
        { href: "/super-admin/dentistry", label: "Manage dentistry", icon: Stethoscope },
        { href: "/super-admin/pharmacies", label: "Manage pharmacies", icon: Pill },
        { href: "/super-admin/revenue", label: "Review revenue", icon: LineChart },
        { href: "/super-admin/support", label: "Open tickets", icon: Users },
      ]
    : demoPlan && normalizedRole === "owner"
      ? planDemoNavigation[demoPlan].slice(1, 4).map(({ href, label, icon }) => ({
          href,
          label,
          icon,
        }))
    : normalizedRole === "owner"
      ? [
          { href: "/dashboard/patients", label: "Register patient", icon: Users },
          { href: "/dashboard/appointments", label: "Appointments", icon: CalendarCheck },
          { href: "/dashboard/consultations", label: "Consultations", icon: Stethoscope },
          { href: "/dashboard/billing", label: "Billing", icon: ReceiptText },
          { href: "/dashboard/inventory?action=add-item", label: "Add stock", icon: Package },
          { href: "/dashboard/reports", label: "Reports", icon: LineChart },
        ]
      : normalizedRole === "seller"
        ? [
            { href: "/dashboard/open-shift", label: "Open shift", icon: LogIn },
            { href: "/dashboard/sales", label: "Record sale", icon: ShoppingCart },
            { href: "/dashboard/close-shift", label: "Close shift", icon: LogOut },
          ]
      : [
          { href: "/dashboard/inventory", label: "Inventory", icon: Package },
          { href: "/dashboard/expiry-alerts", label: "Expiry alerts", icon: Pill },
          { href: "/dashboard/prescriptions", label: "Prescriptions", icon: ClipboardList },
        ];
  const footerLink = user.is_platform_admin
    ? { href: "/super-admin/analytics", label: "Platform Analytics" }
    : demoPlan === "dentistry-plan" && normalizedRole === "owner"
      ? { href: "/dashboard/billing", label: "Billing Reminders" }
      : demoPlan === "pharmacy-plan" && normalizedRole === "owner"
        ? { href: "/dashboard/sales", label: "Daily Sales" }
      : demoPlan && normalizedRole === "owner"
        ? { href: "/dashboard/reports", label: demoPlan === "starter-clinic" ? "Monthly Reports" : "Plan Reports" }
    : normalizedRole === "seller"
      ? { href: "/dashboard/sales", label: "Shift Sales" }
      : normalizedRole === "pharmacist"
        ? { href: "/dashboard/inventory", label: "Stock Control" }
        : { href: "/dashboard/reports", label: "Owner Reports" };
  const notificationHref = user.is_platform_admin ? "/super-admin/activity" : "/dashboard/notifications";
  const scopedHref = (href: string) => authTabId ? withAuthTabParam(href, authTabId) : href;

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setAuthTabId(getOrCreateAuthTabId());
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  async function signOut() {
    if (isDemoSession) {
      await fetch("/api/demo-logout", { method: "POST" });
    } else if (hasSupabaseConfig()) {
      await createSupabaseBrowserClient().auth.signOut({ scope: "local" });
    } else {
      await fetch("/api/demo-logout", { method: "POST" });
    }

    router.push("/");
    router.refresh();
  }

  async function resetDemo() {
    setDemoActionError(null);
    try {
      const response = await fetch("/api/demo-reset", { method: "POST" });
      const result = await response.json().catch(() => null);

      if (!response.ok) {
        setDemoActionError(result?.error ?? "Unable to reset this demo.");
        return;
      }

      router.refresh();
    } catch {
      setDemoActionError("Unable to reach the server. Please try again.");
    }
  }

  return (
    <div
      className="min-h-screen bg-[linear-gradient(135deg,#eef6ff_0%,#f8fbff_48%,#ecfdf5_100%)] text-[#07082f]"
      style={
        {
          "--tenant-primary": shellColor,
          "--tenant-accent": brand.accentColor,
        } as CSSProperties
      }
    >
      <AuthTabScope />
      <aside
        id="desktop-navigation"
        className={cn(
          "fixed inset-y-0 left-0 z-30 hidden w-[300px] border-r border-slate-300 bg-white/95 shadow-xl shadow-slate-200/60 transition-transform duration-200 lg:flex lg:flex-col",
          desktopSidebarOpen ? "lg:translate-x-0" : "lg:-translate-x-full",
        )}
      >
        <SidebarContent
          pathname={pathname}
          tenant={tenant}
          brand={brand}
          navigation={navigation}
          scopedHref={scopedHref}
          onSignOut={signOut}
          platformMode={user.is_platform_admin}
          footerLink={footerLink}
        />
      </aside>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-sm lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.aside
              id="mobile-navigation"
              className="flex h-full w-[min(21rem,88vw)] flex-col bg-white shadow-2xl shadow-slate-900/20"
              initial={{ x: -360 }}
              animate={{ x: 0 }}
              exit={{ x: -360 }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
            >
              <div className="flex h-[86px] items-center justify-between border-b border-slate-300 bg-sky-50/50 px-5">
                <Logo
                  label={user.is_platform_admin ? "MediLink" : brand.name}
                  tagline={user.is_platform_admin ? "Platform Control" : brand.tagline}
                  imageUrl={user.is_platform_admin ? null : brand.logoUrl}
                  initials={user.is_platform_admin ? "ML" : brand.initials}
                  color={user.is_platform_admin ? "#7c3aed" : brand.primaryColor}
                />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation"
                >
                  <X className="size-5" />
                </Button>
              </div>
                <SidebarContent
                  pathname={pathname}
                  tenant={tenant}
                  brand={brand}
                  navigation={navigation}
                  scopedHref={scopedHref}
                  onNavigate={() => setMobileOpen(false)}
                  onSignOut={signOut}
                  platformMode={user.is_platform_admin}
                  footerLink={footerLink}
                  compact
                />
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div
        className={cn(
          "transition-[padding] duration-200",
          desktopSidebarOpen ? "lg:pl-[300px]" : "lg:pl-0",
        )}
      >
        <header className="sticky top-0 z-20 h-[86px] border-b border-slate-300 bg-white/90 shadow-sm shadow-slate-200/80 backdrop-blur-xl">
          <div className="flex h-full items-center justify-between gap-4 px-5 sm:px-8">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="grid size-11 place-items-center rounded-lg text-slate-950 transition hover:bg-slate-100 lg:hidden"
              aria-label="Open navigation"
              aria-controls="mobile-navigation"
              aria-expanded={mobileOpen}
            >
              <Menu className="size-6" />
            </button>
            <button
              type="button"
              onClick={() => setDesktopSidebarOpen((value) => !value)}
              className="hidden size-11 place-items-center rounded-lg text-slate-950 transition hover:bg-slate-100 lg:grid"
              aria-label={desktopSidebarOpen ? "Collapse navigation" : "Open navigation"}
              aria-controls="desktop-navigation"
              aria-expanded={desktopSidebarOpen}
            >
              <Menu className="size-6" />
            </button>

            <div className="flex items-center gap-4">
              {isDemoSession ? (
                <div className="flex items-center gap-3">
                  <span className="hidden text-xs font-semibold text-slate-600 sm:inline">
                    Changes are temporary
                  </span>
                  <Button type="button" variant="secondary" size="sm" onClick={resetDemo}>
                    Reset demo
                  </Button>
                </div>
              ) : null}
              <div className="relative hidden md:block">
                <button
                  type="button"
                  onClick={() => setQuickActionsOpen((value) => !value)}
                  className="inline-flex h-12 items-center gap-3 rounded-lg border border-violet-300 bg-violet-50/80 px-5 text-sm font-semibold text-violet-700 shadow-sm shadow-violet-100 transition hover:bg-violet-100"
                  style={{
                    borderColor: `${shellColor}44`,
                    backgroundColor: `${shellColor}12`,
                    color: shellColor,
                  }}
                  aria-expanded={quickActionsOpen}
                >
                  <Zap className="size-4" />
                  Quick Actions
                  <ChevronDown className={cn("size-4 transition-transform", quickActionsOpen ? "rotate-180" : "")} />
                </button>
                <AnimatePresence>
                  {quickActionsOpen ? (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.98 }}
                      transition={{ duration: 0.16 }}
                      className="absolute right-0 mt-2 w-64 rounded-lg border border-slate-300 bg-white p-2 shadow-2xl shadow-slate-200"
                    >
                      {quickActions.map((action) => {
                        const Icon = action.icon;
                        return (
                          <Link
                            key={action.href}
                            href={scopedHref(action.href)}
                            onClick={() => setQuickActionsOpen(false)}
                            className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                          >
                            <Icon className="size-4" style={{ color: shellColor }} aria-hidden="true" />
                            {action.label}
                          </Link>
                        );
                      })}
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
              <Link
                href={scopedHref(notificationHref)}
                onClick={() => {
                  setQuickActionsOpen(false);
                  setUserMenuOpen(false);
                }}
                className="relative grid size-11 place-items-center rounded-lg border border-slate-200 bg-white text-slate-900 shadow-sm shadow-slate-100 transition hover:border-sky-300 hover:bg-sky-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
                aria-label="Notifications"
              >
                <Bell className="size-5" />
                {notificationCount > 0 ? (
                  <span className="absolute right-1 top-1 grid size-5 place-items-center rounded-full bg-violet-600 text-[11px] font-bold text-white">
                    {notificationCount > 9 ? "9+" : notificationCount}
                  </span>
                ) : null}
              </Link>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setUserMenuOpen((value) => !value)}
                  className="flex items-center gap-3 rounded-lg border border-transparent px-2 py-1.5 transition hover:border-slate-200 hover:bg-sky-50"
                >
                  <div className="grid size-11 place-items-center rounded-full bg-gradient-to-br from-amber-200 to-sky-200 text-sm font-bold text-slate-900 ring-2 ring-white">
                    {initials(user.full_name)}
                  </div>
                  <div className="hidden text-left sm:block">
                    <p className="text-sm font-bold text-slate-950">{user.full_name}</p>
                    <p className="text-xs font-medium text-slate-600 capitalize">{roleLabel}</p>
                  </div>
                  <ChevronDown className="hidden size-4 text-slate-600 sm:block" />
                </button>
                {userMenuOpen ? (
                  <div className="absolute right-0 mt-2 w-48 rounded-lg border border-slate-300 bg-white p-2 shadow-xl shadow-slate-200">
                    <button
                      type="button"
                      onClick={signOut}
                      className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                    >
                      <LogOut className="size-4" />
                      Sign out
                    </button>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </header>

        <main className="px-5 py-7 sm:px-8">
          {demoActionError ? (
            <p className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800" role="alert">
              {demoActionError}
            </p>
          ) : null}
          <div key={pathname}>{children}</div>
        </main>
      </div>
    </div>
  );
}

function SidebarContent({
  pathname,
  tenant,
  brand,
  navigation,
  scopedHref,
  onNavigate,
  onSignOut,
  compact = false,
  platformMode = false,
  footerLink,
}: {
  pathname: string;
  tenant: Tenant;
  brand: ReturnType<typeof tenantBranding>;
  navigation: NavigationItem[];
  scopedHref: (href: string) => string;
  onNavigate?: () => void;
  onSignOut: () => void;
  compact?: boolean;
  platformMode?: boolean;
  footerLink: { href: string; label: string };
}) {
  return (
    <>
      {!compact ? (
        <div className="flex h-[86px] items-center border-b border-slate-300 bg-sky-50/50 px-7">
          <Logo
            label={platformMode ? "MediLink" : brand.name}
            tagline={platformMode ? "Platform Control" : brand.tagline}
            imageUrl={platformMode ? null : brand.logoUrl}
            initials={platformMode ? "ML" : brand.initials}
            color={platformMode ? "#7c3aed" : brand.primaryColor}
          />
        </div>
      ) : null}
      <nav className="grid gap-3 px-4 py-8">
        <p className="px-4 text-xs font-bold uppercase tracking-[0.18em] text-slate-400">
          Main Menu
        </p>
        {navigation.map((item) => (
          <NavItem
            key={item.href}
            item={item}
            pathname={pathname}
            brandColor={platformMode ? "#7c3aed" : brand.primaryColor}
            href={scopedHref(item.href)}
            onNavigate={onNavigate}
          />
        ))}
      </nav>
      <div className="mt-auto p-4">
        <div className="overflow-hidden rounded-lg border border-violet-200 bg-gradient-to-br from-white to-violet-50/70 shadow-md shadow-violet-100">
          <div className="p-4">
            <p className="text-sm font-bold text-slate-950">
              {platformMode ? "MediLink Platform" : tenant.name}
            </p>
            {!platformMode ? (
              <p className="mt-1 text-xs font-semibold text-slate-500">{brand.email}</p>
            ) : null}
            <p className="mt-2 flex items-center gap-2 text-xs font-semibold text-emerald-600">
              <span className="size-2 rounded-full bg-emerald-500" />
              {platformMode ? "Owner view" : "Active"}
            </p>
          </div>
          <Link
            href={scopedHref(footerLink.href)}
            onClick={onNavigate}
            className="flex h-12 w-full items-center justify-between border-t border-violet-100 px-4 text-sm font-semibold text-slate-700 transition hover:bg-violet-50"
          >
            {footerLink.label}
            <ChevronDown className="size-4" />
          </Link>
          <button
            type="button"
            onClick={onSignOut}
            className="flex h-11 w-full items-center gap-2 border-t border-violet-100 px-4 text-sm font-semibold text-slate-600 transition hover:bg-white/70 hover:text-slate-900"
          >
            <LogOut className="size-4" />
            Sign out
          </button>
        </div>
      </div>
    </>
  );
}

function NavItem({
  item,
  href,
  pathname,
  brandColor,
  onNavigate,
}: {
  item: NavigationItem;
  href: string;
  pathname: string;
  brandColor: string;
  onNavigate?: () => void;
}) {
  const isSectionRoot = item.href === "/dashboard" || item.href === "/super-admin";
  const active = isSectionRoot
    ? pathname === item.href
    : pathname === item.href || pathname.startsWith(`${item.href}/`);
  const Icon = item.icon;

  return (
    <Link
      href={href}
      onClick={onNavigate}
      className={cn(
        "flex h-12 items-center gap-4 rounded-lg px-4 text-[15px] font-semibold transition",
        active
          ? "text-white shadow-lg shadow-slate-200"
          : "border border-transparent text-slate-700 hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700",
      )}
      style={
        active
          ? {
              backgroundColor: brandColor,
            }
          : undefined
      }
    >
      <Icon className="size-5" />
      {item.label}
    </Link>
  );
}
