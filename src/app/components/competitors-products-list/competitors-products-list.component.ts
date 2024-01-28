import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ProductsService } from '../../services/products.service';
import { CompetitorsProduct } from '../../models/competitors-product.model';
import { DateCustomFormatPipe } from '../../directives/date-custom-format.pipe';
import { DateDifferencePipe } from '../../directives/date-difference.directive';
import { GoodCardTallComponent } from '../good-card-tall/good-card-tall.component';
import { SlideSwitcherComponent } from '../slide-switcher/slide-switcher.component';
import { ComponentsBindingService } from '../../services/components-binding.service';
import { dumbParent } from '../../shared/animation.function';

@Component({
  selector: 'app-competitors-products-list',
  standalone: true,
  imports: [CommonModule, DateCustomFormatPipe, DateDifferencePipe, GoodCardTallComponent, SlideSwitcherComponent],
  templateUrl: './competitors-products-list.component.html',
  styleUrl: './competitors-products-list.component.scss',
  animations: [dumbParent()]
})
export class CompetitorsProductsListComponent {
  id: string | null = null;
  isCardVisible: boolean = false;
  showHideLabel: string = "show card";
  constructor(
    private route: ActivatedRoute,
    private productsService: ProductsService,
    private bindingService: ComponentsBindingService
  ) {}

  ngOnInit() {
    
    this.route.paramMap.subscribe(params => {
      
      this.id = params.get('id');
      if (this.id) {
        this.productsService.getCompetitorsProductsList(this.id).subscribe(data => {
          
          this.data = data;
        })
      }
      // Use this.id as needed
    });

    this.bindingService.sliderEvent$.subscribe(isVisible => {
      this.isCardVisible = isVisible;
      if (this.isCardVisible) {
        this.showHideLabel = "hide card";
      } else {
        this.showHideLabel = "show card";
      }
    });
  }

  data: CompetitorsProduct[] = [
    // {
    //   position: 1,
    //   competitorName: "Competitor 1",
    //   price: 20,
    //   clientDifference: 1.4,
    //   averageDifference: 2.4,
    //   lastCheck: new Date(),
    //   lastPriceChanged: new Date(),
    //   isFreeDelivery: true
    // },
    // {
    //   position: 2,
    //   competitorName: "Competitor 2",
    //   price: 22,
    //   clientDifference: 1.4,
    //   averageDifference: 2.4,
    //   lastCheck: new Date(),
    //   lastPriceChanged: new Date(),
    //   isFreeDelivery: true
    // },
    // {
    //   position: 3,
    //   competitorName: "Competitor 3",
    //   price: 23,
    //   clientDifference: 1.4,
    //   averageDifference: 2.4,
    //   lastCheck: new Date(),
    //   lastPriceChanged: new Date(),
    //   isFreeDelivery: true
    // }

  ];

  sortData(column: string) {
    if (column === 'position') {
      // implement sorting logic for position
    } else if (column === 'competitor') {
      // implement sorting logic for competitor
    }
    // ... implement for other columns as needed
  }

  performAction(item: any) {
    // Logic to perform action when action buttons are clicked
  }
}
