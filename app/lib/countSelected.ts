interface CountSelectedProps {
	params: {
		search?: string;
		sort?: string;
		continent?: string | string[];
		language?: string | string[];
	},
		type: "continent" | "language";
}

export function countSelected({ params, type }: CountSelectedProps) {
	const value = params[type];

	if (typeof value === "string") return 1;
	if (Array.isArray(value)) return value.length;
	
  return 0;
}
