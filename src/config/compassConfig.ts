import type { CompassConfig } from "../types/compassConfig.ts";
import { withUserConfig } from "../utils/config-overlay.ts";

export const compassConfig: CompassConfig = withUserConfig("compass", {
	// 关闭站点罗盘：/compass/ 会重定向到 /404/，导航入口由 navBarConfig 自动裁掉。
	// 想恢复就改回 true，内容数据仍在 src/data/compass.ts，没有丢。
	enable: false,
	title: "$t:compass",
	description: "$t:compassBanner",
});
