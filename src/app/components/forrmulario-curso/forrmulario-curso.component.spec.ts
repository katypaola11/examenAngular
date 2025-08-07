import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ForrmularioCursoComponent } from './forrmulario-curso.component';

describe('ForrmularioCursoComponent', () => {
  let component: ForrmularioCursoComponent;
  let fixture: ComponentFixture<ForrmularioCursoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ForrmularioCursoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ForrmularioCursoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
