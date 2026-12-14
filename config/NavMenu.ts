// Header导航菜单接口定义
export interface NavMenuItem {
    name: string;
    path: string;
    dropdown: boolean;
    children?: NavMenuItem[];
}

// Header导航菜单数据
export const NavMenu: NavMenuItem[] = [
    {
        name: "首页",
        path: "/",
        dropdown: false
    },
    {
        name: "产品中心",
        path: "/products1",
        dropdown: true,
        children: [
            {
                name: "源码商城",
                path: "/products",
                dropdown: false,
                children: []
            },
            {
                name: "新闻博客",
                path: "/products2",
                dropdown: false,
                children: []
            },
            {
                name: "AI助手",
                path: "/products3",
                dropdown: false,
                children: []
            },
            {
                name: "搜索引擎",
                path: "/products4",
                dropdown: false,
                children: []
            }
        ]
    },
    {
        name: "新闻资讯",
        path: "/news",
        dropdown: false
    },
    {
        name: "技术社区",
        path: "/forum",
        dropdown: false
    },
    {
        name: "商业授权",
        path: "/license",
        dropdown: true,
        children: [
            {
                name: "授权查询",
                path: "/auth/query",
                dropdown: false
            },
            {
                name: "授权申请",
                path: "/auth/apply",
                dropdown: false
            }
        ]
    },
    {
        name: "联系我们",
        path: "/about",
        dropdown: true,
        children: [
            {
                name: "关于我们",
                path: "/about",
                dropdown: false
            },
            {
                name: "联系方式",
                path: "/about/contact",
                dropdown: false,
                children: []
            },
            {
                name: "在线留言",
                path: "/about/message",
                dropdown: false,
                children: []
            }
        ]
    }
]

export default NavMenu;
