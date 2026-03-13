import { Component, inject, OnInit } from '@angular/core';
import { EstadoService } from '../../../services/estado.service';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterLink } from "@angular/router";
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTableDataSource } from '@angular/material/table';
import { Estado } from '../../../models/estado.model';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { AnimacaoDialog } from '../../animacao-dialog/animacao-dialog';
import { FormBuilder, FormGroup } from '@angular/forms';


@Component({
  selector: 'app-estado-list',
  imports: [
    MatToolbarModule,
    RouterLink,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatTableModule,
    MatButtonModule,
    MatDialogModule,
    CommonModule,
  ],
  templateUrl: './estado-list.html',
  styleUrl: './estado-list.css',
})
export class EstadoList implements OnInit {
  readonly dialog = inject(MatDialog);
  readonly form: FormGroup;
  readonly fb = inject(FormBuilder);

  displayedColumns: string[] = ['numero', 'nome', 'sigla', 'acao'];

  dataSource = new MatTableDataSource<Estado>([]);

  constructor(
    private estadoService: EstadoService,
  ) {
    this.form = this.fb.group({
      nome: [''],
      sigla: [''],
      idRegiao: [null]
    })
  }

  ngOnInit(): void {
    this.estadoService.findAll().subscribe(data => {
      this.dataSource.data = data;
    })
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLocaleLowerCase();
  }

  openDialog(enterAnimationDuration: string, exitAnimationDuration: string): void {
    this.dialog.open(AnimacaoDialog, {
      width: '250px',
      enterAnimationDuration,
      exitAnimationDuration,
      disableClose: true //impedir do usuário fechar o dialog clicando fora ou pressionando ESC
    })
  }
}
