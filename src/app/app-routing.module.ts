import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PlayerDetailsComponent } from './Components/player-details/player-details.component';
import { TestComponent } from './Components/test/test.component';

const routes: Routes = [
  {
    path: '', component: TestComponent
  },
  {
    path: 'player-details/:id', component: PlayerDetailsComponent
  },
  {
    path: '**', redirectTo: ''
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
