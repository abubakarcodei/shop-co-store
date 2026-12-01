import Link from "next/link";
import Image from "next/image";
import { TwitterIcon, FacebookIcon, InstagramIcon, GithubIcon } from "@/components/ui/icons";

const PAYMENT_BADGES = [
  { name: "Visa", src: "/images/badge_visa.svg", width: 47, height: 30 },
  { name: "Mastercard", src: "/images/badge_mastercard.svg", width: 47, height: 30 },
  { name: "PayPal", src: "/images/badge_paypal.svg", width: 47, height: 30 },
  { name: "Apple Pay", src: "/images/badge_applepay.svg", width: 47, height: 30 },
  { name: "Google Pay", src: "/images/badge_gpay.svg", width: 47, height: 30 },
];

export function Footer() {
  return (
    <footer className="bg-[#F0F0F0] pt-32 md:pt-40 pb-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-8 md:gap-12 pb-12 border-b border-black/10">
          {/* Brand Info */}
          <div className="col-span-2 md:col-span-4 space-y-5">
            <Link href="/" className="font-integral text-3xl font-black tracking-tight text-black block">
              SHOP.CO
            </Link>
            <p className="text-sm text-black/60 max-w-xs leading-relaxed">
              We have clothes that suits your style and which you&apos;re proud to
              wear. From women to men.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-1">
              <Link
                href="#"
                className="w-8 h-8 rounded-full bg-white border border-black/10 flex items-center justify-center text-black hover:bg-black hover:text-white transition-colors p-2"
                aria-label="Twitter"
              >
                <TwitterIcon className="w-4 h-4" />
              </Link>
              <Link
                href="#"
                className="w-8 h-8 rounded-full bg-white border border-black/10 flex items-center justify-center text-black hover:bg-black hover:text-white transition-colors p-2"
                aria-label="Facebook"
              >
                <FacebookIcon className="w-4 h-4" />
              </Link>
              <Link
                href="#"
                className="w-8 h-8 rounded-full bg-white border border-black/10 flex items-center justify-center text-black hover:bg-black hover:text-white transition-colors p-2"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </Link>
              <Link
                href="#"
                className="w-8 h-8 rounded-full bg-white border border-black/10 flex items-center justify-center text-black hover:bg-black hover:text-white transition-colors p-2"
                aria-label="GitHub"
              >
                <GithubIcon className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Company */}
          <div className="col-span-1 md:col-span-2 space-y-4">
            <h4 className="font-semibold text-sm tracking-wider uppercase text-black">
              COMPANY
            </h4>
            <ul className="space-y-3 text-sm text-black/60">
              <li><Link href="#" className="hover:text-black transition">About</Link></li>
              <li><Link href="#" className="hover:text-black transition">Features</Link></li>
              <li><Link href="#" className="hover:text-black transition">Works</Link></li>
              <li><Link href="#" className="hover:text-black transition">Career</Link></li>
            </ul>
          </div>

          {/* Help */}
          <div className="col-span-1 md:col-span-2 space-y-4">
            <h4 className="font-semibold text-sm tracking-wider uppercase text-black">
              HELP
            </h4>
            <ul className="space-y-3 text-sm text-black/60">
              <li><Link href="#" className="hover:text-black transition">Customer Support</Link></li>
              <li><Link href="#" className="hover:text-black transition">Delivery Details</Link></li>
              <li><Link href="#" className="hover:text-black transition">Terms & Conditions</Link></li>
              <li><Link href="#" className="hover:text-black transition">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* FAQ */}
          <div className="col-span-1 md:col-span-2 space-y-4">
            <h4 className="font-semibold text-sm tracking-wider uppercase text-black">
              FAQ
            </h4>
            <ul className="space-y-3 text-sm text-black/60">
              <li><Link href="#" className="hover:text-black transition">Account</Link></li>
              <li><Link href="#" className="hover:text-black transition">Manage Deliveries</Link></li>
              <li><Link href="#" className="hover:text-black transition">Orders</Link></li>
              <li><Link href="#" className="hover:text-black transition">Payments</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div className="col-span-1 md:col-span-2 space-y-4">
            <h4 className="font-semibold text-sm tracking-wider uppercase text-black">
              RESOURCES
            </h4>
            <ul className="space-y-3 text-sm text-black/60">
              <li><Link href="#" className="hover:text-black transition">Free eBooks</Link></li>
              <li><Link href="#" className="hover:text-black transition">Development Tutorial</Link></li>
              <li><Link href="#" className="hover:text-black transition">How to - Blog</Link></li>
              <li><Link href="#" className="hover:text-black transition">YouTube Playlist</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Payment Badges */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-black/60">
          <p className="text-center md:text-left">Shop.co © 2000-2023, All Rights Reserved</p>

          <div className="flex items-center gap-[10.28px] md:gap-3">
            {PAYMENT_BADGES.map((badge) => (
              <div
                key={badge.name}
                className="w-[39.96px] h-[25.74px] md:w-[46.61px] md:h-[30.03px] rounded-[5.38px] overflow-hidden flex items-center justify-center shadow-[0_3.5px_10.8px_rgba(0,0,0,0.08)] bg-white shrink-0"
              >
                <Image
                  src={badge.src}
                  alt={badge.name}
                  width={badge.width}
                  height={badge.height}
                  className="w-full h-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
