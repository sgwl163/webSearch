/**
 * 获取当前布局的宽度是否小于768px
 */
export const isMobileWidth = (width = 768) => {
    return document.body.clientWidth < width
}

/**
 * 是否为手机设备
 */
export const isMobile = () => {
    return !!navigator.userAgent.match(
        /android|webos|ip(hone|ad|od)|opera (mini|mobi|tablet)|iemobile|windows.+(phone|touch)|mobile|fennec|kindle (Fire)|Silk|maemo|blackberry|playbook|bb10\; (touch|kbd)|Symbian(OS)|Ubuntu Touch/i
    )
}

/**
 * 构造完整的 URL，通过组合相对 URL 和基础 URL。
 * 默认基础 URL 为环境变量中的 NEXT_PUBLIC_CDN_URL。
 * @param relativeUrl - 要处理的相对或绝对 URL
 * @param domain - 可选的自定义域名，覆盖默认基础 URL
 * @returns 完整的 URL 字符串
 * @throws Error 如果基础 URL 无效或缺少协议
 */
export const fullUrl = (
    relativeUrl: string,
    domain: string = ''
): string => {
    // 处理空或无效输入
    if (!relativeUrl?.trim()) {
        return '';
    }
    const trimmedUrl = relativeUrl.trim();
    // 处理绝对 URL，直接返回
    if (trimmedUrl.startsWith('http://') || trimmedUrl.startsWith('https://')) {
        return trimmedUrl;
    }
    // 获取基础 URL，优先级：传入的 domain > 环境变量 > 默认兜底值
    const baseUrl = domain || process.env.NEXT_PUBLIC_CDN_URL || 'https://thinkct.oss-cn-beijing.aliyuncs.com';
    // 规范化基础 URL（移除末尾斜杠）和相对 URL（确保开头有斜杠）
    const normalizedBase = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;
    const normalizedRelative = trimmedUrl.startsWith('/') ? trimmedUrl : `/${trimmedUrl}`;
    return `${normalizedBase}${normalizedRelative}`;
};

/*
 * 格式化时间戳
 */
export const timeFormat = (dateTime: string | number | null = null, fmt: string = 'yyyy-mm-dd hh:MM:ss'): string => {
    // 处理时间戳（秒或毫秒）
    let date: Date;
    if (dateTime == null) {
        date = new Date(); // 默认使用当前时间
    } else if (typeof dateTime === 'number') {
        // 如果时间戳是秒（10位），转换为毫秒
        const timestamp = dateTime.toString().length <= 10 ? dateTime * 1000 : dateTime;
        date = new Date(timestamp);
    } else {
        const value = dateTime.trim();
        if (/^-?\d+(\.\d+)?$/.test(value)) {
            const numericTimestamp = Number(value);
            date = new Date(value.length <= 10 ? numericTimestamp * 1000 : numericTimestamp);
        } else {
            date = new Date(value.replace(' ', 'T')); // 字符串输入
        }
    }

    // 检查日期是否有效
    if (isNaN(date.getTime())) {
        return 'Invalid Date';
    }

    // 定义格式化映射，支持 m 和 mm，d 和 dd
    const formats: { [key: string]: string | number } = {
        'yyyy': date.getFullYear(),
        'mm': String(date.getMonth() + 1).padStart(2, '0'), // 两位月
        'm': date.getMonth() + 1, // 一位月
        'dd': String(date.getDate()).padStart(2, '0'), // 两位日
        'd': date.getDate(), // 一位日
        'hh': String(date.getHours()).padStart(2, '0'),
        'MM': String(date.getMinutes()).padStart(2, '0'),
        'ss': String(date.getSeconds()).padStart(2, '0'),
    };

    // 替换格式化字符串中的占位符
    let result = fmt;
    for (const [key, value] of Object.entries(formats)) {
        result = result.replace(key, String(value));
    }

    return result;
};

export const formatContentDate = (value: string | number | null | undefined, format = "yyyy/mm/dd"): string => {
    if (!value || (typeof value === "string" && (value.trim() === "" || /^0+(?:\.0+)?$/.test(value.trim())))) return "—";
    const formatted = timeFormat(value, format);
    return formatted === "Invalid Date" ? "—" : formatted;
};

/*
 * 字符串补位
 */
export const padStart = (str: string, maxLength: number, fillString = ' ') => {
    if (str.length >= maxLength) return str

    const fillLength = maxLength - str.length
    let times = Math.ceil(fillLength / fillString.length)
    while ((times >>= 1)) {
        fillString += fillString
        if (times === 1) {
            fillString += fillString
        }
    }
    return fillString.slice(0, fillLength) + str
}

/**
 * 格式化金额，始终保留两位小数。
 */
export const formatPrice = (value: number | string | null | undefined): string => {
    const amount = typeof value === 'number' ? value : Number(value);
    return Number.isFinite(amount) ? amount.toFixed(2) : '0.00';
};
