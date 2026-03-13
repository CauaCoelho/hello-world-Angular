import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { MatToolbar } from "@angular/material/toolbar";
import { MatCardModule } from '@angular/material/card';
import { MatFormField, MatFormFieldModule, MatLabel } from "@angular/material/form-field";
import { MatButtonModule } from '@angular/material/button';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { EstadoService } from '../../services/estado.service';
import { Estado } from '../../models/estado.model';
import { MatInputModule } from '@angular/material/input';
import { RegiaoService } from '../../services/regiao.service';
import { Regiao } from '../../models/regiao.model';
import { MatOption } from '@angular/material/autocomplete';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { AnimacaoDialog } from '../animacao-dialog/animacao-dialog';

@Component({
  selector: 'app-estado-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatToolbar,
    MatFormField,
    MatCardModule,
    MatOption,
    MatButtonModule,
    MatLabel,
    RouterLink,
    MatOption,
    MatDialogModule,
  ],
  templateUrl: './estado-form.html',
  styleUrl: './estado-form.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class EstadoForm implements OnInit {
  readonly dialog = inject(MatDialog);
  readonly form: FormGroup;
  regioes: Regiao[] = [];

  constructor(
    private fb: FormBuilder,
    private estadoService: EstadoService,
    private regiaoService: RegiaoService,
    private router: Router
  ) {
    this.form = this.fb.group({
      nome: [''],
      sigla: [''],
      idRegiao: [null]
    })
  }

  ngOnInit(): void {
    this.regiaoService.getRegioes().subscribe(data => { this.regioes = data })
  }


  salvar() {
    const estado: Estado = this.form.getRawValue() as Estado;

    this.estadoService.create(estado).subscribe({
      next: () => {
        console.log();
        this.router.navigateByUrl('/estados');
      },
      error: (err) => {
        console.log('Erro ao salvar estado', err);
      }
    })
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
