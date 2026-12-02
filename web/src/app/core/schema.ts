export interface ProgramLeader {
	id: number;
	nickname: string;
	mobile: string | null;
}

export interface ProgramEvent {
	id: number;
	status: "public" | "cancelled" | string;
	name: string;
	type: string | null;
	description: string | null;
	dateFrom: string;
	dateTill: string;
	timeFrom: string | null;
	timeTill: string | null;
	meetingStart: string | null;
	meetingEnd: string | null;
	publishedAt: string | null;
	cancelledAt: string | null;
	groups: string[];
	leadersEvent: boolean;
	leaders: ProgramLeader[];
	registrationUrl: string | null;
}

export interface Photo {
	id: number;
	width: number | null;
	height: number | null;
	bg: string | null;
	urls: { small: string; big: string; original: string };
}

export interface AlbumPhoto extends Photo {
	caption: string | null;
	takenAt: string;
}

export interface Album {
	id: number;
	name: string;
	dateFrom: string;
	dateTill: string;
	publishedAt: string | null;
	coverPhoto: Photo | null;
}

export interface AlbumDetail extends Album {
	description: string | null;
	chronicle: AlbumChronicle | null;
	event: AlbumEvent | null;
	videos?: AlbumVideo[];
	downloadUrl: string;
}

export interface AlbumVideo {
	id: number;
	youtubeId: string;
	caption: string | null;
	url: string;
	embedUrl: string;
}

export interface AlbumEvent {
	id: number;
	name: string;
	type: string | null;
	dateFrom: string;
	dateTill: string;
	groups: string[];
	leadersEvent: boolean;
	leaders: { id: number; nickname: string }[];
	river: string | null;
	waterKm: number | null;
}

export interface GalleryItem {
	albumId: number;
	name: string;
	dateFrom: string;
	dateTill: string;
	publishedAt: string | null;
	summary: boolean;
	chronicle: boolean;
	photo: Photo | null;
	previewPhotos?: Photo[];
}

export interface PublicGroupLeader {
	id: number;
	nickname: string;
	firstName: string | null;
	lastName: string | null;
	email: string | null;
	mobile: string | null;
	profilePhotoUrl: string | null;
}

export interface PublicGroup {
	id: number;
	shortName: string;
	name: string;
	color: string | null;
	darkColor: string | null;
	children: boolean;
	meetingDay: "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | null;
	leader: PublicGroupLeader | null;
}

export interface PublicBoardMember {
	memberId: number;
	function: string | null;
	nickname: string;
	firstName: string | null;
	lastName: string | null;
	email: string | null;
	mobile: string | null;
	profilePhotoUrl: string | null;
}

export interface AlbumChronicle {
	fileName: string;
	size: number;
	updatedAt: string;
	url: string;
}

export interface GalleryStats {
	albums: number;
	photos: number;
}

export type CampKind = "tabor" | "putak";

export interface PublicCampLeader {
	id: number;
	nickname: string;
	firstName: string | null;
	lastName: string | null;
	email: string | null;
	mobile: string | null;
}

export interface PublicCamp {
	id: number;
	kind: CampKind;
	name: string;
	dateFrom: string;
	dateTill: string;
	place: string | null;
	river: string | null;
	price: number | null;
	theme: string | null;
	groups: string[];
	leadersEvent: boolean;
	leader: PublicCampLeader | null;
	registrationUrl: string | null;
}

export interface PublicCampHistoryItem {
	id: number;
	kind: CampKind;
	name: string;
	dateFrom: string;
	dateTill: string;
	place: string | null;
	river: string | null;
	theme: string | null;
	leader: string | null;
	albumId: number | null;
}

export interface PublicCampHistoryYear {
	year: number;
	camps: PublicCampHistoryItem[];
}
