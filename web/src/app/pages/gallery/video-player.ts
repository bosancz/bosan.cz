import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from "@angular/core";
import { DomSanitizer } from "@angular/platform-browser";
import { AlbumVideo } from "../../core/schema";
import { TypographyPipe } from "../../core/typography";

@Component({
	selector: "bo-video-player",
	imports: [TypographyPipe],
	changeDetection: ChangeDetectionStrategy.OnPush,
	templateUrl: "./video-player.html",
	styleUrl: "./video-player.scss",
})
export class VideoPlayer {
	readonly video = input.required<AlbumVideo>();

	private readonly sanitizer = inject(DomSanitizer);

	protected readonly playing = signal(false);
	protected readonly thumbnailUrl = computed(() => `https://i.ytimg.com/vi/${this.video().youtubeId}/hqdefault.jpg`);
	protected readonly embedUrl = computed(() =>
		this.sanitizer.bypassSecurityTrustResourceUrl(`${this.video().embedUrl}?autoplay=1&rel=0`),
	);
	protected readonly label = computed(() => this.video().caption || "Video z YouTube");
}
