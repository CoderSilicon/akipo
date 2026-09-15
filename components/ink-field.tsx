export function InkField() {
  return (
    <div
      className="relative grid min-h-[530px] place-items-center bg-[radial-gradient(ellipse_at_48%_45%,rgba(0,0,0,0.06),transparent_54%)] max-[760px]:mt-[70px] max-[760px]:min-h-[420px] before:absolute before:top-[21%] before:left-[20%] before:h-[9px] before:w-[9px] before:rounded-full before:bg-ink before:opacity-80 before:content-[''] after:absolute after:right-[18%] after:bottom-[23%] after:h-[5px] after:w-[5px] after:rounded-full after:bg-ink after:opacity-80 after:content-['']"
      aria-label="Abstract ink painting inspired by a single brush gesture"
    >
      <div className="absolute h-[430px] w-[50px] origin-center rotate-[25deg] rounded-[48%_52%_40%_60%] bg-ink opacity-[0.94] shadow-[18px_12px_0_rgba(29,40,41,0.12),-13px_-30px_0_rgba(29,40,41,0.08)]" />
      <div className="absolute h-[45px] w-[300px] origin-center translate-x-[10px] translate-y-[20px] rotate-[-38deg] rounded-[60%_40%_50%_45%] bg-ink opacity-[0.94]" />
      <div className="absolute h-[3.5px] w-[360px] origin-center translate-x-[18px] translate-y-[45px] rotate-[-45deg] rounded-full bg-ink opacity-50" />
      <span className="absolute right-[3%] bottom-[8%] text-[22px] text-accent [writing-mode:vertical-rl]">
        一筆
        <br />
        <small className="font-sans text-[9px] tracking-[0.12em]">one gesture</small>
      </span>
    </div>
  )
}
