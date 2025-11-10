import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DxListModule } from 'devextreme-angular/ui/list';
// import { ArrayStore, DataSource } from 'devextreme-angular/common/data';
import { DataSourceOptions } from 'devextreme/common/data';

@Component({
  selector: 's1-root',
  imports: [RouterOutlet, DxListModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'sample-remote-one';

  // dataSource = new DataSource(new ArrayStore({
  //   data: [{ id: 1, name: 'Item 1' }, { id: 2, name: 'Item 2' }]
  // }));
  dataSource: DataSourceOptions = {
    store: {
      type: 'array',
      data: [{ id: 1, name: 'Item 1' }, { id: 2, name: 'Item 2' }],
    }
  };
}
