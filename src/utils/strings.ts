
namespace Strings {

	export function capitalizeFirstLetter(str: string) {
		return str.charAt(0).toUpperCase() + str.slice(1);
	}

	export function beautify(str: string) {
		str = str.trim();
		str = str.split(/\s+/).map(s => capitalizeFirstLetter(s.toLowerCase())).join(" ");
		return str.trim();
	}

	export function stringToHash(string: string) {
		let hash = 0;

		if (string.length == 0) return hash;

		for (let i = 0; i < string.length; i++) {
			const char = string.charCodeAt(i);
			hash = ((hash << 5) - hash) + char;
		}

		return hash;
	}

	export function isDisplayable(a: string | undefined): a is string {
		return a != undefined && a.length > 0;
	}

	export function areDisplayEqual(a: string | undefined, b: string | undefined) {
		if (!isDisplayable(a) && !isDisplayable(b))
			return true;
		return a === b;
	}

	export function fingerprint(str: string): number {
		str = str.toLowerCase();
		let hash = 0;
		for (let i = 0; i < str.length; i++) {
			hash = (hash * 31 + str.charCodeAt(i)) | 0;
		}
		return Math.abs(hash);
	}

	export function toIdCompliant(value: string) {
		// return value.toLowerCase().replaceAll(" ", "-").replaceAll("'", "-").replaceAll('"', "-");
		return value.trim().normalize("NFD")
			.replace(/[\u0300-\u036f]/g, "")
			.toLowerCase()
			.replaceAll(" ", "-").replaceAll("'", "-").replaceAll('"', "-")
			.replaceAll("&", "-").replaceAll(".", "-")
			.replaceAll("----", "-")
			.replaceAll("---", "-")
			.replaceAll("--", "-");
	}

	export function cutString(str: string, limit: number, cut = "..") {
		if (str.length > limit) {
			return str.substring(0, limit) + cut;
		}

		return str;
	}

}

export default Strings;
