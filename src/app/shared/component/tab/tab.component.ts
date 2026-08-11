import { Component, OnInit } from '@angular/core';
import { skills } from '../../const/tab';
import { Iskill } from '../../model/tab';
@Component({
  selector: 'app-tab',
  templateUrl: './tab.component.html',
  styleUrls: ['./tab.component.css']
})
export class TabComponent implements OnInit {
 
  skills : Iskill[] = skills
  selectSkill : string = ""

  constructor() { }

  ngOnInit(): void {
  }

  onClick(heading : string){
this.selectSkill = heading
  }


}
