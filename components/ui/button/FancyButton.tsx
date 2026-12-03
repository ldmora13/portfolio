import React from 'react';

export default function FancyButton({ children = "Contact Me"}) {
  return (
    <div
      className="group relative m-0 inline-block cursor-pointer box-border border-2 border-current bg-transparent p-[1.25em_2em] text-center text-[13px] font-bold tracking-wider text-foreground no-underline outline-none transition-all duration-300 ease-in-out select-none hover:bg-foreground hover:text-background"
    >
      <span className="absolute left-[1.5em] top-1/2 h-0.5 w-6.25 -translate-y-1/2 bg-current transition-all duration-300 ease-linear group-hover:w-3.75"></span>
      <span className="absolute left-[2.5px] -top-0.5 h-0.5 w-6.25 bg-background transition-all duration-500 ease-out group-hover:-left-0.5 group-hover:w-0"></span>

      <span className="block pl-[2em] text-left text-[1.125em] leading-[1.33333em] text-current no-underline uppercase transition-all duration-300 ease-in-out group-hover:pl-[1.5em]">
        {children}
      </span>
      <span className="absolute -bottom-0.5 right-7.5 h-0.5 w-6.25 bg-background transition-all duration-500 ease-out group-hover:right-0 group-hover:w-0"></span>
      <span className="absolute -bottom-0.5 right-7.5 h-0.5 w-2.5 bg-background transition-all duration-500 ease-out group-hover:right-0 group-hover:w-0"></span>
    </div>
  );
}
