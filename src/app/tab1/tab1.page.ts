import { Component } from '@angular/core';
import { Platform } from '@ionic/angular';
import { NativeAudio } from '@capacitor-community/native-audio';
import { CapacitorVideoPlayer } from 'capacitor-video-player';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false,
})
export class Tab1Page {
  constructor(private platform: Platform) {}

  async playAudio() {
    if (!this.platform.is('hybrid')) {
      console.log('This functionality only works on Android/iOS devices');
      return;
    }

    try {
      await NativeAudio.preload({
        assetId: 'sample-audio',
        assetPath: 'https://actions.google.com/sounds/v1/alarms/beep_short.ogg',
        audioChannelNum: 1,
        isUrl: true,
      });

      // Play the preloaded audio
      await NativeAudio.play({
        assetId: 'sample-audio',
      });
      console.log('Native audio playing on Android device');
    } catch (error) {
      console.error('Error playing remote audio:', error);
    }
  }

  playVideo() {}
}
