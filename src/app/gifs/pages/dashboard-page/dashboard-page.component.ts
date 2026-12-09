import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SideMenuHeaderComponent } from '../../components/side-menu-header.component/side-menu-header.component';
import { SideMenuOptionsComponent } from '../../components/side-menu-options.component/side-menu-options.component';
import { SideMenuComponent } from '../../components/side-menu.component/side-menu.component';

@Component({
  selector: 'app-dashboard-page',
  imports: [RouterOutlet, SideMenuComponent],
  templateUrl: './dashboard-page.component.html',
  standalone:true
})
export default class DashboardPageComponent { }
