import { NgModule } from '@angular/core';

// PrimeNG Components - Solo los componentes básicos y más usados
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { CardModule } from 'primeng/card';
import { TableModule } from 'primeng/table';
import { DialogModule } from 'primeng/dialog';
import { ToastModule } from 'primeng/toast';
import { ToolbarModule } from 'primeng/toolbar';
import { MenubarModule } from 'primeng/menubar';
import { MenuModule } from 'primeng/menu';
import { PanelModule } from 'primeng/panel';
import { AvatarModule } from 'primeng/avatar';
import { BadgeModule } from 'primeng/badge';
import { RippleModule } from 'primeng/ripple';
import { DividerModule } from 'primeng/divider';
import { ImageModule } from 'primeng/image';

const PRIMENG_MODULES = [
  // Form Components
  ButtonModule,
  InputTextModule,
  
  // Data Components
  TableModule,
  
  // Panel Components
  CardModule,
  PanelModule,
  ToolbarModule,
  DividerModule,
  
  // Overlay Components
  DialogModule,
  ToastModule,
  
  // Menu Components
  MenubarModule,
  MenuModule,
  
  // Media Components
  ImageModule,
  
  // Misc Components
  AvatarModule,
  BadgeModule,
  RippleModule,
];

@NgModule({
  imports: PRIMENG_MODULES,
  exports: PRIMENG_MODULES,
})
export class PrimeNGModule {}