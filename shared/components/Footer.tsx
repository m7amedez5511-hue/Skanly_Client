"use client";
import React from "react";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import InstagramIcon from "@mui/icons-material/Instagram";

const Footer = () => {
  return (
    <footer
      style={{
        background: "var(--primary-800)",
        color: "var(--neutral-300)",
        borderTop: "1px solid var(--neutral-700)",
        boxShadow: "inset 0 1px 4px 0 rgba(0,0,0,0.15)",
      }}
      className="pt-12 pb-6"
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-4 text-right">
          {/* Saknly Section */}
          <div>
            <h3 style={{ color: "var(--text-white)" }} className="text-2xl font-bold mb-4">سكنلي</h3>
            <p style={{ color: "var(--neutral-400)" }} className="text-sm mb-1">
              رحلتك نحو المنزل المثالي تبدأ من هنا.
            </p>
            <p style={{ color: "var(--neutral-400)" }} className="text-sm">
              اعثر على العقارات للإيجار والبيع بسهولة.
            </p>
          </div>

          {/* Quick Links Section */}
          <div>
            <h4 style={{ color: "var(--text-white)" }} className="text-xl font-semibold mb-4">
              روابط سريعة
            </h4>
            <ul className="text-sm space-y-2">
              <li>
                <a
                  href="/properties?listingType=rent"
                  style={{ color: "var(--neutral-300)" }}
                  className="hover-link block text-right"
                >
                  إيجار
                </a>
              </li>
              <li>
                <a
                  href="/properties?listingType=sale"
                  style={{ color: "var(--neutral-300)" }}
                  className="hover-link block text-right"
                >
                  شراء
                </a>
              </li>
              <li>
                <a
                  href="/uploadProperty"
                  style={{ color: "var(--neutral-300)" }}
                  className="hover-link block text-right"
                >
                  بيع
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  style={{ color: "var(--neutral-300)" }}
                  className="hover-link block text-right"
                >
                  من نحن
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  style={{ color: "var(--neutral-300)" }}
                  className="hover-link block text-right"
                >
                  اتصل بنا
                </a>
              </li>
            </ul>
          </div>

          {/* Follow Us Section */}
          <div>
            <h4 style={{ color: "var(--text-white)" }} className="text-xl font-semibold mb-4">تابعنا</h4>
            <div className="flex flex-row-reverse gap-4 justify-end">
              <a href="#" className="icon-link">
                <FacebookIcon sx={{ fontSize: 28, color: "var(--primary-400)" }} />
              </a>
              <a href="#" className="icon-link">
                <TwitterIcon sx={{ fontSize: 28, color: "var(--primary-400)" }} />
              </a>
              <a href="#" className="icon-link">
                <InstagramIcon sx={{ fontSize: 28, color: "var(--primary-400)" }} />
              </a>
            </div>
          </div>

          {/* Contact Section */}
          <div>
            <h4 style={{ color: "var(--text-white)" }} className="text-xl font-semibold mb-4">
              تواصل معنا
            </h4>
            <p style={{ color: "var(--neutral-400)" }} className="text-sm mb-1">
              ١٢٣ شارع النيل، القاهرة، مصر
            </p>
            <a
              href="mailto:contact@saknly.com"
              style={{ color: "var(--primary-300)" }}
              className="hover-link block text-right"
            >
              contact@saknly.com
            </a>
          </div>
        </div>

        <div
          style={{
            borderTop: "1px solid var(--neutral-700)",
            color: "var(--neutral-500)",
          }}
          className="mt-10 pt-6 text-center text-sm"
        >
          <span className="inline-block align-middle">
            © 2025 سكنلي. جميع الحقوق محفوظة.
          </span>
        </div>
      </div>
      <style jsx>{`
        .hover-link:hover {
          color: var(--primary-400) !important;
          transition: color 0.2s;
        }
        .icon-link:hover :global(svg) {
          color: var(--primary-300) !important;
          transition: color 0.2s;
        }
      `}</style>
    </footer>
  );
};

export default Footer;
