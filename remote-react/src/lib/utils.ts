export const getHttpResponse = async (data: Response) => {
  const temp = await data.json();

  return {
    status: data.status,
    message: temp.message,
  }
}

export const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: '2-digit',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const formatDate2 = (dateString: string) => {
  const date = new Date(dateString);
  // return date.toLocaleDateString('en-US', {
  //   year: 'numeric',
  //   month: 'long',
  //   day: 'numeric',
  // });
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
};

export const formatDate3 = (dateString: string) => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
  }).format(date);
};

// format time 09:41 AM
export const formatTime = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
};

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount)
}

export function formatCurrencyCompact(amount: number): string {
  return new Intl.NumberFormat("en", { notation: "compact" }).format(amount);
  //Ex, "1.2M"
}

export function isValidJSON(str: string) {
  try {
    JSON.parse(str);
    return true;
  } catch (e) {
    return false;
  }
}

export const formatTimeAgo = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
// rtf.format(-1, "day"); // "yesterday"
// rtf.format(3, "hour"); // "in 3 hours"
// rtf.format(-2, "week"); // "2 weeks ago"

export const getTimeAgo = (dateString: string) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  const intervals: { [key: string]: number } = {
    year: 31536000,
    month: 2592000,
    week: 604800,
    day: 86400,
    hour: 3600,
    minute: 60,
    second: 1,
  };

  for (const [unit, seconds] of Object.entries(intervals)) {
    const interval = Math.floor(diffInSeconds / seconds);
    if (interval >= 1) {
      return formatTimeAgo.format(-interval, unit as Intl.RelativeTimeFormatUnit);
    }
  }

  return "just now";
};

// export const formatDuration = new Intl.DurationFormat("en", { style: "long" });
// df.format({ hours: 1, minutes: 30 }); // "1 hour, 30 minutes"

export const formatList = new Intl.ListFormat("en", { style: "long", type: "conjunction" });
// lf.format(["Alice", "Bob", "Carol"]); // "Alice, Bob, and Carol"

export const enCardinalRules = new Intl.PluralRules("en-US");
// console.log(enCardinalRules.select(0)); // "other"
// console.log(enCardinalRules.select(1)); // "one"

export const enOrdinalRules = new Intl.PluralRules("en-US", { type: "ordinal" });
// console.log(enOrdinalRules.select(0)); // "other" (0th)
// console.log(enOrdinalRules.select(1)); // "one"   (1st)

const suffixes = new Map([
  ["one", "st"],
  ["two", "nd"],
  ["few", "rd"],
  ["other", "th"],
]);
export const formatOrdinals = (n: number) => {
  const rule = enOrdinalRules.select(n);
  const suffix = suffixes.get(rule);
  return `${n}${suffix}`;
};

// formatOrdinals(0); // '0th'
// formatOrdinals(1); // '1st'


export const generateSecurePassword = (length: number = 12): string => {
  const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+~`|}{[]:;?><,./-=";
  let password = "";
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * charset.length);
    // include at least one character from each category
    if (i === 0) {
      password += charset[Math.floor(Math.random() * 26)]; // lowercase
    } else if (i === 1) {
      password += charset[Math.floor(Math.random() * 26) + 26]; // uppercase
    } else if (i === 2) {
      password += charset[Math.floor(Math.random() * 10) + 52]; // digits
    } else if (i === 3) {
      password += charset[Math.floor(Math.random() * 32) + 62]; // special characters
    } else {
      password += charset[randomIndex];
    }
  }
  return password;
};

// calculate date from now in today, this week, this month, this year
export const calculateDateFromNow = (dateRange: string): Date => {
  const now = new Date();
  switch (dateRange) {
    case 'today':
      return new Date(now.getFullYear(), now.getMonth(), now.getDate());
    case 'week':
      // const firstDayOfWeek = new Date(now.setDate(now.getDate() - now.getDay()));
      // return new Date(firstDayOfWeek.getFullYear(), firstDayOfWeek.getMonth(), firstDayOfWeek.getDate());
      // get date from today to last 7 days
      const lastWeek = new Date(now);
      lastWeek.setDate(now.getDate() - 7);
      return lastWeek;
    case 'month':
      // return new Date(now.getFullYear(), now.getMonth(), 1);
      // get date from today to last month
      const lastMonth = new Date(now);
      lastMonth.setMonth(now.getMonth() - 1);
      return lastMonth;
    case 'year':
      // return new Date(now.getFullYear(), 0, 1);
      // get date from today to last year
      const lastYear = new Date(now);
      lastYear.setFullYear(now.getFullYear() - 1);
      return lastYear;
    default:
      return new Date(0);
  }
};
