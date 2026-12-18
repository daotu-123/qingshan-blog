import type { AnnouncementConfig } from "../types/announcementConfig";

export const announcementConfig: AnnouncementConfig = {
	// 公告标题，留空则走i18n默认标题
	title: "",

	// 公告内容
	content: "从折腾免费云服务器到用 Markdown 写博客，青山札记是怎么上线的？",

	// 是否允许用户关闭公告
	closable: true,

	link: {
		// 启用链接
		enable: true,
		// 链接文本
		text: "读建站手记",
		// 链接 URL
		url: "/posts/blog-launch-story/",
		// 内部链接
		external: false,
	},
};
