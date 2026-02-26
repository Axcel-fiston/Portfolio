import React from "react";

export default function Footer() {
  return (
    <footer className="py-10 px-6 border-t border-gray-100">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-xs text-gray-400 tracking-wide">
          © {new Date().getFullYear()} Axcel Fiston
        </p>
        <p className="text-xs text-gray-300">
          Designed & built with care
        </p>
      </div>
    </footer>
  );
}