type Token =
  | { type: 'number'; value: number }
  | { type: 'ident'; value: string }
  | { type: 'op'; value: '+' | '-' | '*' | '/' | '^' }
  | { type: 'paren'; value: '(' | ')' };

const CONSTANTS: Record<string, number> = {
  pi: Math.PI,
  e: Math.E,
};

const FUNCTIONS: Record<string, (x: number) => number> = {
  sqrt: Math.sqrt,
  ln: Math.log,
  log: Math.log10,
  abs: Math.abs,
  sin: Math.sin,
  cos: Math.cos,
  tan: Math.tan,
  exp: Math.exp,
};

function normalizeInput(raw: string): string {
  let s = raw
    .trim()
    .toLowerCase()
    .replace(/π/g, 'pi')
    .replace(/,/g, '.')
    .replace(/[−–]/g, '-')
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/\s+/g, '');

  // Insert implicit multiplication in unambiguous spots:
  // 2pi, 2(x), 3sqrt(2), )2, )(, )pi, pi(, e(
  s = s.replace(/(\d)(pi|e|sqrt|ln|log|abs|sin|cos|tan|exp|\()/g, '$1*$2');
  s = s.replace(/(\))(\d|pi|e|sqrt|ln|log|abs|sin|cos|tan|exp|\()/g, '$1*$2');
  s = s.replace(/\b(pi|e)(\d|\()/g, '$1*$2');
  return s;
}

function tokenize(expr: string): Token[] | null {
  const tokens: Token[] = [];
  let i = 0;
  while (i < expr.length) {
    const ch = expr[i];
    if ((ch >= '0' && ch <= '9') || ch === '.') {
      let numStr = '';
      let dotCount = 0;
      while (i < expr.length && ((expr[i] >= '0' && expr[i] <= '9') || expr[i] === '.')) {
        if (expr[i] === '.') dotCount += 1;
        if (dotCount > 1) return null;
        numStr += expr[i];
        i += 1;
      }
      const val = Number(numStr);
      if (!Number.isFinite(val)) return null;
      tokens.push({ type: 'number', value: val });
    } else if (ch >= 'a' && ch <= 'z') {
      let id = '';
      while (i < expr.length && expr[i] >= 'a' && expr[i] <= 'z') {
        id += expr[i];
        i += 1;
      }
      tokens.push({ type: 'ident', value: id });
    } else if (ch === '+' || ch === '-' || ch === '*' || ch === '/' || ch === '^') {
      tokens.push({ type: 'op', value: ch });
      i += 1;
    } else if (ch === '(' || ch === ')') {
      tokens.push({ type: 'paren', value: ch });
      i += 1;
    } else {
      return null;
    }
  }
  return tokens;
}

/**
 * Safely evaluates basic arithmetic & math expressions (no eval/Function).
 */
export function evaluateMathExpression(raw: string): number | null {
  if (!raw || typeof raw !== 'string') return null;
  const normalized = normalizeInput(raw);
  if (!normalized) return null;

  const tokens = tokenize(normalized);
  if (!tokens || tokens.length === 0) return null;

  let pos = 0;
  const peek = (): Token | undefined => tokens[pos];
  const consume = (): Token | undefined => tokens[pos++];

  function parseExpression(): number | null {
    let left = parseTerm();
    if (left === null) return null;

    while (true) {
      const tok = peek();
      if (tok?.type === 'op' && (tok.value === '+' || tok.value === '-')) {
        consume();
        const right = parseTerm();
        if (right === null) return null;
        left = tok.value === '+' ? left + right : left - right;
      } else {
        break;
      }
    }
    return left;
  }

  function parseTerm(): number | null {
    let left = parseUnary();
    if (left === null) return null;

    while (true) {
      const tok = peek();
      if (tok?.type === 'op' && (tok.value === '*' || tok.value === '/')) {
        consume();
        const right = parseUnary();
        if (right === null) return null;
        if (tok.value === '/') {
          if (right === 0) return null;
          left /= right;
        } else {
          left *= right;
        }
      } else {
        break;
      }
    }
    return left;
  }

  function parseUnary(): number | null {
    const tok = peek();
    if (tok?.type === 'op' && (tok.value === '+' || tok.value === '-')) {
      consume();
      const val = parseUnary();
      if (val === null) return null;
      return tok.value === '-' ? -val : val;
    }
    return parsePower();
  }

  function parsePower(): number | null {
    const base = parsePrimary();
    if (base === null) return null;

    const tok = peek();
    if (tok?.type === 'op' && tok.value === '^') {
      consume();
      const exp = parseUnary(); // right-associative, handles 2^-1
      if (exp === null) return null;
      return Math.pow(base, exp);
    }
    return base;
  }

  function parsePrimary(): number | null {
    const tok = peek();
    if (!tok) return null;

    if (tok.type === 'number') {
      consume();
      return tok.value;
    }

    if (tok.type === 'ident') {
      consume();
      if (tok.value in CONSTANTS) {
        return CONSTANTS[tok.value];
      }
      if (tok.value in FUNCTIONS) {
        const next = peek();
        if (next?.type !== 'paren' || next.value !== '(') return null;
        consume(); // '('
        const arg = parseExpression();
        if (arg === null) return null;
        const close = peek();
        if (close?.type !== 'paren' || close.value !== ')') return null;
        consume(); // ')'
        return FUNCTIONS[tok.value](arg);
      }
      return null;
    }

    if (tok.type === 'paren' && tok.value === '(') {
      consume();
      const val = parseExpression();
      if (val === null) return null;
      const close = peek();
      if (close?.type !== 'paren' || close.value !== ')') return null;
      consume();
      return val;
    }

    return null;
  }

  const result = parseExpression();
  if (result === null || pos !== tokens.length || !Number.isFinite(result)) {
    return null;
  }
  return result;
}
