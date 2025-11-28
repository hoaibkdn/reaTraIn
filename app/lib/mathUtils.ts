export const bigArray: number[] = Array.from({ length: 100000 }).map((_, i) => i);

export function fibonacci(n: number): number {
  if (n <= 1) return 1;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

export function primeNumbers(limit: number): number[] {
  const primes: number[] = [];
  for (let num = 2; num < limit; num++) {
    let isPrime = true;
    for (let i = 2; i <= Math.sqrt(num); i++) {
      if (num % i === 0) {
        isPrime = false;
        break;
      }
    }
    if (isPrime) primes.push(num);
  }
  return primes;
}


const NUMBER_UNITS = ["", "K", "M", "B"] as const;
const regFormatFloat = /\d{1,3}(?=(\d{3})+\.\d+[^\d]?$)/g;
const regFormatInteger = /\d{1,3}(?=(\d{3})+[^\d]?$)/g;

const isNull = (obj: unknown): obj is null | undefined => {
  return obj === null || obj === undefined;
};

export const formatNumber = (
  num: number | string,
  units?: boolean,
  fixed?: number | string,
  zeroFiexed?: boolean
): string => {
  const numValue = Number(num);
  if (isNaN(numValue)) {
    return "";
  }
  let fixedValue = typeof fixed === "string" ? parseInt(fixed, 10) : fixed;
  let formattedNum: number | string = numValue;

  if (units) {
    if (isNaN(fixedValue as number) || fixedValue === undefined) {
      fixedValue = 1;
    }
    let idx = Math.floor((parseInt(String(formattedNum)).toFixed(0).length - 1) / 3);
    const maxIdx = NUMBER_UNITS.length - 1;
    if (idx >= maxIdx) {
      idx = maxIdx;
      formattedNum = (Number(formattedNum) / Math.pow(1000, idx)).toFixed(fixedValue);
    } else {
      if (Number(formattedNum) < 1000 && zeroFiexed) {
        formattedNum = (Number(formattedNum) / Math.pow(1000, idx)).toFixed(fixedValue);
        formattedNum = parseFloat(String(formattedNum)).toString();
      } else {
        formattedNum = (Number(formattedNum) / Math.pow(1000, idx)).toFixed(fixedValue);
      }
      if (Number(formattedNum) >= 1000) {
        formattedNum = (Number(formattedNum) / 1000).toFixed(fixedValue);
        idx += 1;
      }
    }
    formattedNum += NUMBER_UNITS[idx];
  } else if (fixedValue !== undefined && !isNaN(fixedValue)) {
    formattedNum = Number(formattedNum).toFixed(fixedValue);
  }

  const formattedString = String(formattedNum);
  return formattedString.replace(
    formattedString.indexOf(".") === -1 ? regFormatInteger : regFormatFloat,
    "$&,"
  );
};

// Extended HTMLInputElement to include IE-specific properties
type ExtendedHTMLInputElement = (HTMLInputElement | HTMLTextAreaElement) & {
  selectionStart?: number;
  selectionEnd?: number;
  ovalue?: string;
};

// Extended DocumentSelection for IE support
interface IERange extends Range {
  duplicate(): IERange;
  moveToElementText(element: Element): void;
  inRange(range: Range): boolean;
  moveStart(unit: string, count: number): void;
  text: string;
}

interface DocumentSelection {
  createRange(): IERange;
}

interface ExtendedDocument extends Document {
  selection?: DocumentSelection;
}

export function getCaret(
  inp: ExtendedHTMLInputElement,
  flag?: boolean
): number {
  if (inp.selectionStart === undefined || (typeof inp.selectionStart === 'number' && isNaN(inp.selectionStart))) {
    // IE Support
    const doc = document as ExtendedDocument;
    if (!doc.selection) {
      return 0;
    }
    const srng = doc.selection.createRange();
    if (inp.tagName.toLowerCase() === "textarea") {
      const rng = srng.duplicate();
      rng.moveToElementText(inp);
      let pos = -1;
      while (rng.inRange(srng)) {
        rng.moveStart("character", 1);
        pos++;
      }
      return flag === true ? srng.text.replace(/\r\n/g, "\n").length + pos : pos;
    } else {
      const len = flag === true ? srng.text.length : 0;
      srng.moveStart("character", -inp.value.length);
      return len + srng.text.length;
    }
  } else {
    return flag === true ? (inp.selectionEnd ?? inp.selectionStart ?? 0) : (inp.selectionStart ?? 0);
  }
}

const gRegexp = {
  unnum: /[^\d]/g,
  unnum_dot: /[^\d.]/g,
  match_num: /[\d,]+(?:\.\d+)?/g,
  match_dollar: /(?:\$ ?)?[\d,]+(?:\.\d+)?/g,
  number: /\d{1,3}(?=(\d{3})+(\.\d+)?$)/g,
  phone: /^(\d{3})(\d{3})/,
  text: /[,.?;](?=[A-Za-z])/g,
  trend: /-?\d+(?:\.\d+)?/,
  prev_zero: /^0+(?=\d)/,
  suffix_zero: /\.0+$/,
  phone_suffix: / .+$/,
  search: /[^\w\d\s,#.*+'"?-]/g,
} as const;

type FormatterFunction = (value: string, blank?: string) => string;

function doFormat(
  text: string | null | undefined,
  blank: string | undefined,
  regMatch: RegExp,
  regValid: RegExp,
  formatter: FormatterFunction
): string {
  if (isNull(text) || text === "") {
    return blank || "";
  }
  const textStr = String(text);
  const html: string[] = [];
  let match: RegExpExecArray | null;
  let idx = 0;
  const regexp = new RegExp(regMatch.source, regMatch.flags);
  while ((match = regexp.exec(textStr))) {
    html.push(textStr.substring(idx, match.index));
    html.push(formatter(match[0].replace(regValid, ""), blank));
    idx = match.index + match[0].length;
  }
  html.push(textStr.substring(idx));
  return html.join("");
}

export function formatNumberWrap(
  value: string | number,
  blank?: string | boolean,
  thirdArg?: string | boolean
): string {
  let prefix = "";
  let actualValue: string | number = value;
  let actualBlank: string | boolean | undefined = blank;

  if (arguments.length === 3 && thirdArg !== undefined) {
    prefix = String(value);
    actualValue = blank as string | number;
    actualBlank = thirdArg;
  }

  const blankStr = typeof actualBlank === "string" ? actualBlank : undefined;
  return actualValue === "0" && actualBlank ? (blankStr || "") : prefix + formatNumber(actualValue);
}

export function formatMoney(
  price: number | string | null | undefined,
  blank?: string,
  fix?: number,
  prefix: string = "",
  units?: boolean,
  zeroFiexed?: boolean
): string {
  if (isNull(price)) {
    return blank || "";
  }
  return `${prefix}${formatNumber(price, units === undefined ? true : units, fix, zeroFiexed)}`;
}

function formatePercent(value: string | number, fix?: number): string {
  return formatNumber(Number(value) * 100, false, fix || 2) + "%";
}

type FormatFunction = (text: string | number, blank?: string, ...args: any[]) => string;

export const formats: Record<string, FormatFunction> = {
  // 12345 -> 12,345
  number: function (text: string | number, blank?: string): string {
    const textStr = String(text).replace(/[^\d-+.,]/g, "");
    return doFormat(textStr, blank, gRegexp.match_num, gRegexp.unnum_dot, formatNumberWrap);
  },
  float: function (text: string | number, blank?: string): string {
    const textStr = String(text).replace(/[^\d-+.,]/g, "");
    return doFormat(textStr, blank, gRegexp.match_num, gRegexp.unnum_dot, formatNumberWrap);
  },
  // 1234 -> $1,234
  dollar: function (text: string | number, blank?: string): string {
    const textStr = String(text).replace(/[^\d-+.,]/g, "");
    return textStr ? `$${formats.number(textStr, blank)}` : "";
  },
  // 775000 -> $775k
  dollar_unit: function (
    text: string | number,
    blank?: string,
    fix?: number,
    prefix?: string,
    units?: boolean
  ): string {
    const textStr = String(text).replace(/[^\d-+.,]/g, "");
    return doFormat(
      textStr,
      blank,
      gRegexp.match_dollar,
      gRegexp.unnum_dot,
      (value: string, blankParam?: string) => {
        return formatMoney(
          value,
          blankParam,
          fix || 1,
          prefix === undefined ? "$" : prefix,
          units,
          true
        );
      }
    );
  },
  percent: function (text: string | number, blank?: string, fix?: number): string {
    const textStr = String(text).replace(/[^\d-+.,]/g, "");
    return blank && !textStr ? blank : formatePercent(textStr, fix);
  },
  // 9114455667 -> 911-445-5667
  phone: function (text: string | number, blank?: string): string {
    const textStr = String(text);
    return blank && !textStr ? blank : textStr.replace(gRegexp.phone, "$1-$2-");
  },
};

const unformatNumber = /[^\d-+.]/g;
export const unformats = {
  number(text: string): string {
    return text.replace(unformatNumber, "");
  },
  float(text: string): string {
    return text.replace(unformatNumber, "").replace(/\.+$/g, "");
  },
  dollar(text: string): string {
    return text.replace(unformatNumber, "");
  },
  phone(text: string): string {
    return text.replace(unformatNumber, "");
  },
};

type InputEventConfig = {
  split: RegExp;
  reg_ignore?: RegExp;
  reg_backspace?: RegExp;
  rep_backspace?: string;
  reg_format?: RegExp;
  rep_format?: string | ((match: string, ...args: string[]) => string);
  dot_format?: RegExp;
  max?: number | string;
  min?: number | string;
  prefix?: string;
  length?: number;
  name?: string;
  format?: boolean;
  dotlength?: number;
};

export const gInputEvent: Record<string, InputEventConfig> = {
  num: {
    split: gRegexp.unnum,
    reg_ignore: gRegexp.prev_zero,
  },
  number: {
    split: gRegexp.unnum,
    reg_ignore: gRegexp.prev_zero,
    reg_backspace: /\d(\d{3})(?=(,|$))/,
    rep_backspace: "$1",
    reg_format: gRegexp.number,
    rep_format: "$&,",
  },
  float: {
    split: gRegexp.unnum_dot,
    reg_ignore: gRegexp.prev_zero,
    reg_backspace: /\d(\d{3})(?=(,|$))/,
    rep_backspace: "$1",
    reg_format: /\B(?=(\d{3})+\b)/g,
    dot_format: /\B(?=(\d{3})+\.)/g,
    rep_format: "$&,",
    max: "",
    min: "",
  },
  dollar: {
    prefix: "$",
    split: gRegexp.unnum,
    reg_ignore: gRegexp.prev_zero,
    reg_backspace: /\d(\d{3})(?=(,|$))/,
    rep_backspace: "$1",
    reg_format: gRegexp.number,
    rep_format: "$&,",
  },
  phone: {
    length: 10,
    split: gRegexp.unnum,
    reg_ignore: gRegexp.prev_zero,
    reg_backspace: /(\d{2})\d(\d)/,
    rep_backspace: "$1$2",
    reg_format: /(\d{3})(\d{3})?/,
    rep_format: function (_: string, $1: string, $2: string, idx: string, str: string): string {
      return $1 + (str.length > 3 ? "-" + ($2 ? $2 + (str.length > 6 ? "-" : "") : "") : "");
    },
  },
};

// set up input of value Attributes, update at the same time ovalue
function setInputValue(
  input: ExtendedHTMLInputElement,
  value: string
): void {
  input.ovalue = input.value = value;
}

// Helper utils functions (if not available elsewhere)
const utils = {
  setCaret(el: ExtendedHTMLInputElement, pos: number): void {
    if (el.selectionStart !== undefined) {
      el.setSelectionRange(pos, pos);
    }
  },
  on(
    el: Element,
    event: string,
    handler: (this: ExtendedHTMLInputElement, e: Event) => void
  ): void {
    el.addEventListener(event, handler as EventListener);
  },
};

function formatValue(this: ExtendedHTMLInputElement, context: InputEventConfig): void {
  const data = context;
  const ovalue = this.ovalue === undefined ? this.value : this.ovalue;
  let value = this.value;
  let caret = getCaret(this);
  const split = data.split;

  if (data.reg_backspace && value.length + 1 === ovalue.length) {
    const spv = value.split(split);
    const spov = ovalue.split(split);
    if (spv.length === spov.length - 1 && spv.join("") === spov.join("")) {
      value = value.replace(data.reg_backspace!, data.rep_backspace as string);
      caret -= 1;
    }
  }

  caret = caret - value.substring(0, caret).split(split).length + 1;
  value = value.replace(split, "");

  if (data.reg_ignore) {
    value = value.replace(data.reg_ignore, "");
  }

  if (data.max) {
    if (Number(data.max) < Number(value)) {
      if (value.indexOf(".") > -1) {
        value = ovalue;
      } else {
        if (value.length === caret) {
          caret++;
        }
        // Automatically add decimal point
        value = value.substring(0, value.length - 1) + "." + value.substring(value.length - 1);
      }
    }
  }

  if (data.min) {
    if (Number(data.min) > Number(value)) {
      value = ovalue;
    }
  }

  if (data.length) {
    const dotIndex = value.indexOf(".");
    // Truncate the number of digits after the decimal point
    if (dotIndex > -1) {
      const regex = new RegExp("\\.*(\\.\\d{0," + (data.dotlength || "") + "})[\\.\\d]*$");
      value = value.replace(regex, "$1");
    } else if (data.name !== "float") {
      value = value.substring(0, data.length);
    }
  }

  // whether to format numbers
  if (data.reg_format && data.format) {
    if (data.dot_format && value.indexOf(".") > -1) {
      if (typeof data.rep_format === "function") {
        value = value.replace(data.dot_format, data.rep_format as (match: string, ...args: (string | number)[]) => string);
      } else {
        value = value.replace(data.dot_format, data.rep_format as string);
      }
    } else if (data.reg_format) {
      if (typeof data.rep_format === "function") {
        value = value.replace(data.reg_format, data.rep_format as (match: string, ...args: (string | number)[]) => string);
      } else {
        value = value.replace(data.reg_format, data.rep_format as string);
      }
    }
  }

  let idx = 0;
  let count: number;
  while ((count = value.substring(idx, caret).split(split).length - 1) > 0) {
    idx = caret;
    caret += count;
  }

  if (value && data.prefix) {
    value = data.prefix + value;
    caret += data.prefix.length;
  }

  setInputValue(this, value);
  utils.setCaret(this, caret);
}

/**
 * Vue directive configuration
 * v-xxx="{ length: 10, changed: func, format: boolean (The default is true) }"
 * length: You can limit the input length
 * changed: Callback for input changes, Format function(value, oldValue, targetInput){}
 */
interface VueDirectiveBinding {
  name: string;
  value?: {
    length?: number;
    dotlength?: number;
    max?: number;
    min?: number;
    format?: boolean;
    changed?: (value: string, oldValue: string, targetInput: ExtendedHTMLInputElement) => void;
  };
}

interface VueNode {
  context?: unknown;
}

interface FormaterConfig {
  inserted: (el: ExtendedHTMLInputElement, binding: VueDirectiveBinding, vnode: VueNode) => void;
  update: (el: ExtendedHTMLInputElement, binding: VueDirectiveBinding) => void;
  bind: (el: ExtendedHTMLInputElement, binding: VueDirectiveBinding) => void;
}

export const formaterConfig: FormaterConfig = {
  // When the bound element is inserted into DOM middle time
  inserted: function (
    el: ExtendedHTMLInputElement,
    binding: VueDirectiveBinding,
    vnode: VueNode
  ): void {
    const context: InputEventConfig = { ...gInputEvent[binding.name] };
    if (binding.value) {
      if (binding.value.length !== undefined) {
        context.length = binding.value.length;
      }
      if (binding.value.dotlength !== undefined) {
        context.dotlength = binding.value.dotlength;
      }
      if (binding.value.max !== undefined) {
        context.max = binding.value.max;
      }
      if (binding.value.min !== undefined) {
        context.min = binding.value.min;
      }
    }
    context.name = binding.name;
    context.format = !(binding.value?.format === false);
    utils.on(el, "input", function (this: ExtendedHTMLInputElement) {
      // Real data before formatting
      let ov = this.ovalue === undefined ? this.value : this.ovalue;
      ov = unformats[binding.name as keyof typeof unformats]
        ? unformats[binding.name as keyof typeof unformats](ov)
        : ov;
      const init = this.ovalue === undefined;
      // formatted data
      formatValue.call(this, context);

      const v = unformats[binding.name as keyof typeof unformats]
        ? unformats[binding.name as keyof typeof unformats](this.value)
        : this.value;

      if (init || ov !== v) {
        if (binding.value && binding.value.changed) {
          binding.value.changed.call(
            vnode.context as ThisType<unknown>,
            v,
            ov,
            this
          );
        }
      }
    });
  },
  update: function (el: ExtendedHTMLInputElement, binding: VueDirectiveBinding): void {
    const formatFunc = formats[binding.name];
    if (formatFunc && !(binding.value?.format === false)) {
      setInputValue(el, formatFunc(el.value));
    } else {
      setInputValue(el, el.value);
    }
  },
  bind: function (el: ExtendedHTMLInputElement, binding: VueDirectiveBinding): void {
    const formatFunc = formats[binding.name];
    if (formatFunc && !(binding.value?.format === false)) {
      setInputValue(el, formatFunc(el.value));
    } else {
      setInputValue(el, el.value);
    }
  },
};

