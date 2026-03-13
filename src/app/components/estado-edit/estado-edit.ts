import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { EstadoService } from '../../services/estado.service';
import { ActivatedRoute, Router } from '@angular/router';
import { MatFormFieldModule } from "@angular/material/form-field";
import { ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-estado-edit',
  standalone: true,
  imports: [MatFormFieldModule, ReactiveFormsModule, MatInputModule, MatButtonModule],
  templateUrl: './estado-edit.html',
  styleUrl: './estado-edit.css',
})

export class EstadoEdit implements OnInit {

  readonly form = new FormGroup({
    id: new FormControl<number | null>(null),
    nome: new FormControl('', Validators.required),
    sigla: new FormControl('', Validators.required),
    idRegiao: new FormControl<number | null>(null)
  });

  constructor(
    private route: ActivatedRoute,
    private estadoService: EstadoService,
    private router: Router
  ) { }

  ngOnInit(): void {

    const id = this.route.snapshot.paramMap.get('id');

    console.log("ID recebido da rota:", id);

    this.estadoService.findById(Number(id)).subscribe({
      next: (estado: any) => {
        console.log("Estado encontrado:", estado);
        
        this.form.patchValue({
          id: estado.id,
          nome: estado.nome,
          sigla: estado.sigla,
          idRegiao: estado.idRegiao
        });
      },
      error: (err) => {
        console.error('Erro ao buscar estado:', err);
        alert('Erro ao carregar estado para edição.');
      }
    });
  }

  salvar(): void {
    if (this.form.valid){
      this.estadoService.update(<any>this.form.value).subscribe({
        next: () => {
          alert('Estado atualizado com sucesso!');
          this.router.navigate(['/estados']);
        },
        error: (err) => {
          console.error('Erro ao atualizar estado:', err);
          alert('Erro ao atualizar estado.');
        }
      });
    }
  }


}
