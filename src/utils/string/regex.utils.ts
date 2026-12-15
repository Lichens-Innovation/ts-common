export const REGEX_ALPHANUMERIC = /^[a-zA-Z0-9-_ $%#(){}:/.]+$/;

export const REGEX_IPV4 = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;

const IPV4_STRICT_OCTET = '(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]?\\d)';

/** Unlike `REGEX_IPV4`, refuses leading zeros (`192.168.01.1`). habit-hooks-disable non-essential-comment */
export const REGEX_IPV4_STRICT = new RegExp(`^${IPV4_STRICT_OCTET}(?:\\.${IPV4_STRICT_OCTET}){3}$`);

export const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
