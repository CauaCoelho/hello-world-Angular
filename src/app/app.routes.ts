import { Routes } from '@angular/router';
import { EstadoList } from './components/estados/estado-list/estado-list';
import { EstadoForm } from './components/estado-form/estado-form';
import { EstadoEdit } from './components/estado-edit/estado-edit';

export const routes: Routes = [
    {path: 'estados', component: EstadoList, title: 'Estados'},
    {path: 'estados/new', component: EstadoForm, title: 'Incluir Estado'},
    {path: 'estados/edit/:id', component: EstadoEdit, title: 'Editar Estado'}
];
