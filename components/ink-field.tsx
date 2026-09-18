export function InkField() {
  return (
    <div
      className="relative grid min-h-132.5 place-items-center max-[760px]:mt-17.5 max-[760px]:min-h-105 before:absolute before:top-[21%] before:left-[20%] before:h-2.25 before:w-2.25 before:rounded-full before:bg-ink before:opacity-80 before:content-[''] after:absolute after:right-[18%] after:bottom-[23%] after:h-1.25 after:w-1.25 after:rounded-full after:bg-ink after:opacity-80 after:content-['']"
      aria-label="Abstract ink painting inspired by a single brush gesture"
    >
      <div className="absolute h-107.5 w-12.5 origin-center rotate-25 rounded-[48%_52%_40%_60%] bg-ink opacity-[0.94]" />
      <div className="absolute h-11.25 w-75 origin-center translate-x-2.5 translate-y-5 rotate-[-38deg] rounded-[60%_40%_50%_45%] bg-ink opacity-[0.94]" />
      <div className="absolute h-[3.5px] w-90 origin-center translate-x-4.5 translate-y-11.25 -rotate-45 rounded-full bg-ink opacity-50" />
      <span className="absolute right-[3%] bottom-[8%] text-[22px] text-accent [writing-mode:vertical-rl]">
        一筆
        <br />
        <small className="font-sans text-[9px] tracking-[0.12em]">one gesture</small>
      </span>
    </div>
  )
}
