
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GeminiService } from './services/gemini.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [CommonModule],
})
export class AppComponent {
  private readonly geminiService = inject(GeminiService);

  userInput = signal<string>('');
  isLoading = signal<boolean>(false);
  systemDesign = signal<string | null>(null);
  error = signal<string | null>(null);

  onUserInput(event: Event): void {
    const target = event.target as HTMLTextAreaElement;
    this.userInput.set(target.value);
  }

  async generateDesign(): Promise<void> {
    if (!this.userInput().trim()) {
      return;
    }

    this.isLoading.set(true);
    this.systemDesign.set(null);
    this.error.set(null);

    try {
      const result = await this.geminiService.generateSystemDesign(this.userInput());
      this.systemDesign.set(result);
    } catch (e) {
      console.error(e);
      this.error.set('An error occurred while generating the system design. Please check the console for more details.');
    } finally {
      this.isLoading.set(false);
    }
  }
}
