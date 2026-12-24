import "server-only";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import type { Rol } from "./kullanicilar";

export type OturumVerisi = { kullaniciId: number; rol: Rol };

const anahtar = new TextEncoder().encode(process.env.OTURUM_ANAHTARI);
const YEDI_GUN = 7 * 24 * 60 * 60 * 1000;

// JWT imzalanır, şifrelenmez: içeriğini herkes okuyabilir, ama kimse değiştiremez
export async function imzala(veri: OturumVerisi) {
  return new SignJWT(veri)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(anahtar);
}

export async function dogrula(
  token: string | undefined
): Promise<OturumVerisi | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify<OturumVerisi>(token, anahtar, {
      algorithms: ["HS256"],
    });
    return { kullaniciId: payload.kullaniciId, rol: payload.rol };
  } catch {
    return null; // imza bozuk veya süresi dolmuş
  }
}

export async function oturumOlustur(veri: OturumVerisi) {
  const cerezler = await cookies();
  cerezler.set("oturum", await imzala(veri), {
    httpOnly: true, // tarayıcıdaki JavaScript okuyamaz
    secure: process.env.NODE_ENV === "production", // canlıda yalnızca HTTPS
    sameSite: "lax",
    path: "/",
    expires: new Date(Date.now() + YEDI_GUN),
  });
}

export async function oturumSil() {
  (await cookies()).delete("oturum");
}

export async function oturumuOku() {
  return dogrula((await cookies()).get("oturum")?.value);
}
