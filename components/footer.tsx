import Image from "next/image";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-[1320px] px-5 py-14 sm:px-8">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center">
              <Image src="/logo2.png" alt="EdgeStack Logo" width={140} height={35} className="h-8 w-auto object-contain" />
            </div>
            <p className="mt-3 max-w-[40ch] text-[14px] leading-relaxed text-faint">
              A private performance network across legal, insurance and home services,
              specializing in legal lead generation. Access by invitation.
            </p>
          </div>

        </div>

        <p className="mt-12 border-t border-line pt-6 text-[12.5px] leading-relaxed text-faint">
          EdgeStack Media LLC is a marketing company, not a law firm. Programs are available
          where permitted by applicable rules of professional conduct.
        </p>
        <div className="mt-6 flex flex-col gap-2 text-[12.5px] text-faint sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 EdgeStack Media LLC. All rights reserved.</span>
          <span>By invitation only.</span>
        </div>
      </div>
    </footer>
  );
}


