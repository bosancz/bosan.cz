import { ChangeDetectionStrategy, Component, computed, inject, input } from "@angular/core";
import { RouterLink } from "@angular/router";
import { AccountService } from "../../core/account.service";
import { GroupInfo } from "../../core/groups";
import { MarkdownPipe } from "../../core/markdown";
import { AlbumChronicle, AlbumPhoto, AlbumVideo } from "../../core/schema";
import { TypographyPipe } from "../../core/typography";
import { PageToc, PageTocSection } from "../../components/page-toc";
import { chronicleSize } from "./event-format";
import { photoCount } from "./gallery-dates";
import { PhotoGrid } from "./photo-grid";
import { ChronicleViewer } from "./chronicle-viewer";
import { VideoPlayer } from "./video-player";

@Component({
	selector: "bo-event-detail",
	imports: [RouterLink, MarkdownPipe, TypographyPipe, PhotoGrid, PageToc, ChronicleViewer, VideoPlayer],
	changeDetection: ChangeDetectionStrategy.OnPush,
	templateUrl: "./event-detail.html",
	styleUrl: "./event-detail.scss",
})
export class EventDetail {
	readonly name = input<string>();
	readonly dateFrom = input<string>();
	readonly dates = input("");
	readonly water = input("");
	readonly groups = input<GroupInfo[]>([]);
	readonly leaders = input("");
	readonly description = input<string | null>(null);
	readonly summary = input<string | null>(null);
	readonly chronicle = input<AlbumChronicle | null>(null);
	readonly videos = input<AlbumVideo[]>([]);
	readonly albumId = input<string | null>(null);
	readonly photos = input<AlbumPhoto[]>([]);
	readonly photosLoaded = input(false);
	readonly photosFailed = input(false);
	readonly downloadHref = input<string | undefined>();
	readonly failed = input(false);
	readonly failedTitle = input("");
	readonly failedText = input("");
	readonly interniHref = input<string | null>(null);

	protected readonly account = inject(AccountService);

	protected readonly chronicleSize = chronicleSize;
	protected readonly photoCount = photoCount;
	protected readonly showGallery = computed(
		() => !!this.albumId() && (this.photos().length > 0 || this.photosFailed() || !this.photosLoaded()),
	);
	protected readonly tocSections = computed<PageTocSection[] | null>(() => {
		const sections: PageTocSection[] = [];
		if (this.summary()) sections.push({ id: "shrnuti", label: "shrnutí" });
		if (this.chronicle()) sections.push({ id: "kronika", label: "kronika" });
		if (this.videos().length) sections.push({ id: "videa", label: "videa" });
		if (this.showGallery()) sections.push({ id: "fotogalerie", label: "fotogalerie" });
		return sections.length > 1 ? sections : null;
	});
}
