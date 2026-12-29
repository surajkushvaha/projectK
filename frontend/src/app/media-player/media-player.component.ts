import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { FileDetails } from '../declaredValues/webviewer.constants';
@Component({
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-media-player',
  templateUrl: './media-player.component.html',
  styleUrl: './media-player.component.scss'
})
export class MediaPlayerComponent {
  isVideo: boolean = false;
  @Input() fileDetails: FileDetails;
}
