import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

interface StatCard {
  title: string;
  value: string;
  icon: string;
  color: string;
  trend: string;
}

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule]
})
export class DashboardComponent {
  stats = signal<StatCard[]>([
    {
      title: 'Ventas Hoy',
      value: '$12,450',
      icon: 'pi-dollar',
      color: '#10b981',
      trend: '+15%'
    },
    {
      title: 'Pedidos Activos',
      value: '24',
      icon: 'pi-shopping-cart',
      color: '#3b82f6',
      trend: '+8%'
    },
    {
      title: 'Reservas',
      value: '18',
      icon: 'pi-calendar',
      color: '#f59e0b',
      trend: '+12%'
    },
    {
      title: 'Mesas Ocupadas',
      value: '12/20',
      icon: 'pi-table',
      color: '#8b5cf6',
      trend: '60%'
    }
  ]);

  recentOrders = signal([
    { id: '#1234', customer: 'Juan Pérez', items: 3, total: '$45.50', status: 'En preparación' },
    { id: '#1235', customer: 'María García', items: 2, total: '$32.00', status: 'Listo' },
    { id: '#1236', customer: 'Carlos López', items: 4, total: '$68.75', status: 'Entregado' },
    { id: '#1237', customer: 'Ana Martínez', items: 1, total: '$18.25', status: 'En preparación' },
  ]);
}
