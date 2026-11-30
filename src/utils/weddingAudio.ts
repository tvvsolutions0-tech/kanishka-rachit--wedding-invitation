
class WeddingAudioEngine {
  private audio: HTMLAudioElement | null = null;
  private isMuted = false;

  public start(): boolean {
    if (!this.audio) {
      this.audio = new Audio('/music/wedding-song.mp3');
      this.audio.loop = true;
      this.audio.volume = 0.5;

      // Start song from 1 minute 36 seconds
      this.audio.currentTime = 96;
    }

    this.audio.muted = this.isMuted;

    void this.audio.play().catch((error) => {
      console.error('Music playback failed:', error);
    });

    return true;
  }

  public setMuted(muted: boolean): void {
    this.isMuted = muted;
    if (this.audio) {
      this.audio.muted = muted;
    }
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  public getPlaying(): boolean {
    return this.audio !== null && !this.audio.paused;
  }

  public stop(): void {
    if (this.audio) {
      this.audio.pause();
      this.audio.currentTime = 0;
    }
  }
}

export const weddingAudio = new WeddingAudioEngine();
