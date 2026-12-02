import { Injectable, computed, inject } from "@angular/core";
import { ApiService } from "./api.service";

export interface GroupInfo {
	id: string;
	name: string;
	color: string;
	text: string;
}

const DARK_TEXT = "#1d2452";
const LIGHT_TEXT = "#ffffff";
const DEFAULT_COLOR = "#5a6292";

export const CHILD_GROUPS: GroupInfo[] = [
	{ id: "3", name: "3. oddíl", color: "#36802D", text: LIGHT_TEXT },
	{ id: "4", name: "4. oddíl", color: "#3880ff", text: LIGHT_TEXT },
	{ id: "5", name: "5. oddíl", color: "#BB0000", text: LIGHT_TEXT },
	{ id: "6", name: "6. oddíl", color: "#36802D", text: LIGHT_TEXT },
	{ id: "7", name: "7. oddíl", color: "#3880ff", text: LIGHT_TEXT },
	{ id: "8", name: "8. oddíl", color: "#FEC503", text: DARK_TEXT },
	{ id: "22", name: "22. oddíl", color: "#FEC503", text: DARK_TEXT },
];

export const FRIENDS_CLUB: GroupInfo = { id: "KP", name: "Klub přátel", color: "#0F0F0F", text: LIGHT_TEXT };

export const LEADERS: GroupInfo = { id: "V", name: "Pro vedoucí", color: "#8a8f9c", text: LIGHT_TEXT };

function fallbackGroupInfo(id: string): GroupInfo {
	return (
		CHILD_GROUPS.find((group) => group.id === id) ??
		[FRIENDS_CLUB, LEADERS].find((group) => group.id === id) ?? {
			id,
			name: id,
			color: DEFAULT_COLOR,
			text: LIGHT_TEXT,
		}
	);
}

export function textColor(color: string): string {
	const hex = color.replace("#", "");
	const full = hex.length === 3 ? [...hex].map((c) => c + c).join("") : hex;
	const [r, g, b] = [0, 2, 4].map((i) => {
		const channel = parseInt(full.slice(i, i + 2), 16) / 255;
		return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
	});
	const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
	return Number.isNaN(luminance) || luminance < 0.4 ? LIGHT_TEXT : DARK_TEXT;
}

@Injectable({ providedIn: "root" })
export class GroupsService {
	private readonly groups = inject(ApiService).groups();

	private readonly byId = computed(() => {
		const map = new Map<string, GroupInfo>();
		for (const group of this.groups.value() ?? []) {
			if (!group.color) continue;
			map.set(group.shortName, {
				id: group.shortName,
				name: group.name,
				color: group.color,
				text: textColor(group.color),
			});
		}
		return map;
	});

	readonly childGroups = computed(() => CHILD_GROUPS.map((group) => this.info(group.id)));

	info(id: string): GroupInfo {
		return this.byId().get(id) ?? fallbackGroupInfo(id);
	}
}

export function eventGroupIds(event: { groups: string[]; leadersEvent: boolean }): string[] {
	return sortGroupIds(event.leadersEvent ? [...event.groups, LEADERS.id] : event.groups);
}

export function sortGroupIds(ids: string[]): string[] {
	const rank = (id: string) => {
		const index = CHILD_GROUPS.findIndex((group) => group.id === id);
		if (index >= 0) return index;
		if (id === FRIENDS_CLUB.id) return CHILD_GROUPS.length + 1000;
		if (id === LEADERS.id) return CHILD_GROUPS.length + 1001;
		return CHILD_GROUPS.length + (Number(id) || 999);
	};
	return [...ids].sort((a, b) => rank(a) - rank(b) || a.localeCompare(b, "cs"));
}
