import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InsitesComponent } from './insites.component';

describe('InsitesComponent', () => {
  let component: InsitesComponent;
  let fixture: ComponentFixture<InsitesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [InsitesComponent]
    });
    fixture = TestBed.createComponent(InsitesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
