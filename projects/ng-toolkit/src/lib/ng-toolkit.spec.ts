import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NgToolkit } from './ng-toolkit';

describe('NgToolkit', () => {
  let component: NgToolkit;
  let fixture: ComponentFixture<NgToolkit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NgToolkit]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NgToolkit);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
