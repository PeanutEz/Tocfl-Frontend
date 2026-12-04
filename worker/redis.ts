// Client Redis tối giản cho Cloudflare Worker: nói giao thức RESP qua TCP (`cloudflare:sockets`), không cần thư viện.
// Mỗi lần dùng mở một kết nối rồi đóng (Worker không giữ được socket giữa các request).
// REDIS_URL dạng redis://default:<mật khẩu>@<host>:<port>; dùng rediss:// nếu database bật TLS.
import { connect } from "cloudflare:sockets";

export type RedisReply = string | number | null | RedisReply[];
type Arg = string | number;

const enc = new TextEncoder();
const dec = new TextDecoder();
const CONNECT_TIMEOUT_MS = 5000;

function encode(cmds: Arg[][]): Uint8Array {
  let out = "";
  for (const args of cmds) {
    out += `*${args.length}\r\n`;
    for (const a of args) {
      const s = String(a);
      out += `$${enc.encode(s).length}\r\n${s}\r\n`;
    }
  }
  return enc.encode(out);
}

class Conn {
  private buf = new Uint8Array(0);
  private pos = 0;

  constructor(
    private socket: ReturnType<typeof connect>,
    private reader: ReadableStreamDefaultReader<Uint8Array>,
    private writer: WritableStreamDefaultWriter<Uint8Array>,
  ) {}

  /** Gửi nhiều lệnh một lượt rồi đọc đủ chừng ấy câu trả lời. Redis trả lỗi thì ném Error. */
  async pipeline(cmds: Arg[][]): Promise<RedisReply[]> {
    await this.writer.write(encode(cmds));
    const out: RedisReply[] = [];
    for (let i = 0; i < cmds.length; i++) out.push(await this.read());
    return out;
  }

  async cmd(...args: Arg[]): Promise<RedisReply> {
    return (await this.pipeline([args]))[0];
  }

  close(): void {
    this.socket.close().catch(() => {});
  }

  private async fill(): Promise<void> {
    const { value, done } = await this.reader.read();
    if (done || !value) throw new Error("redis: connection closed");
    const rest = this.buf.subarray(this.pos);
    const merged = new Uint8Array(rest.length + value.length);
    merged.set(rest);
    merged.set(value, rest.length);
    this.buf = merged;
    this.pos = 0;
  }

  private async line(): Promise<string> {
    for (;;) {
      for (let i = this.pos; i + 1 < this.buf.length; i++) {
        if (this.buf[i] === 13 && this.buf[i + 1] === 10) {
          const s = dec.decode(this.buf.subarray(this.pos, i));
          this.pos = i + 2;
          return s;
        }
      }
      await this.fill();
    }
  }

  private async read(): Promise<RedisReply> {
    const l = await this.line();
    const rest = l.slice(1);
    switch (l[0]) {
      case "+":
        return rest;
      case "-":
        throw new Error(`redis: ${rest}`);
      case ":":
        return Number(rest);
      case "$": {
        const n = Number(rest);
        if (n < 0) return null;
        while (this.buf.length - this.pos < n + 2) await this.fill();
        const s = dec.decode(this.buf.subarray(this.pos, this.pos + n));
        this.pos += n + 2;
        return s;
      }
      case "*": {
        const n = Number(rest);
        if (n < 0) return null;
        const arr: RedisReply[] = [];
        for (let i = 0; i < n; i++) arr.push(await this.read());
        return arr;
      }
      default:
        throw new Error("redis: bad reply");
    }
  }
}

/** Mở kết nối, đăng nhập, chạy `fn`, luôn đóng kết nối. */
export async function withRedis<T>(redisUrl: string, fn: (r: Conn) => Promise<T>): Promise<T> {
  const u = new URL(redisUrl);
  if (u.protocol !== "redis:" && u.protocol !== "rediss:") throw new Error("redis: bad url");
  const socket = connect(
    { hostname: u.hostname, port: Number(u.port) || 6379 },
    { secureTransport: u.protocol === "rediss:" ? "on" : "off", allowHalfOpen: false },
  );
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    await Promise.race([
      socket.opened,
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error("redis: connect timeout")), CONNECT_TIMEOUT_MS);
      }),
    ]);
  } catch (e) {
    socket.close().catch(() => {});
    throw e;
  } finally {
    clearTimeout(timer);
  }

  const conn = new Conn(socket, socket.readable.getReader(), socket.writable.getWriter());
  try {
    const password = decodeURIComponent(u.password);
    if (password) await conn.cmd("AUTH", decodeURIComponent(u.username) || "default", password);
    return await fn(conn);
  } finally {
    conn.close();
  }
}
