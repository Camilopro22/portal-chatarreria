import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./layout/admin-layout/admin-layout.component')
      .then(m => m.AdminLayoutComponent),
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/dashboard.component')
          .then(m => m.DashboardComponent)
      },
      {
        path: 'inventario',
        loadComponent: () => import('./features/inventario/inventario.component')
          .then(m => m.InventarioComponent)
      },
      {
        path: 'ventas',
        loadComponent: () => import('./features/ventas/ventas.component')
          .then(m => m.VentasComponent)
      },
      {
        path: 'compras',
        loadComponent: () => import('./features/compras/compras.component')
          .then(m => m.ComprasComponent)
      },
      {
        path: 'gastos',
        loadComponent: () => import('./features/gastos/gastos.component')
          .then(m => m.GastosComponent)
      },
      {
        path: 'reportes',
        loadComponent: () => import('./features/reportes/reportes.component')
          .then(m => m.ReportesComponent)
      }
    ]
  },
  { path: '**', redirectTo: '' }
];
