import { values } from "@/content/site";
import { ValueIcon } from "./icons";

export default function Values() {
  return (
    <section id="values" className="scroll-mt-28 bg-z-white-green lg:scroll-mt-20">
      <div className="ro-container flex flex-col gap-10 py-28">
        <div className="flex max-w-[44rem] flex-col gap-3.5">
          <p className="eyebrow text-z-dark-teal">{values.eyebrow}</p>
          <h2 className="m-0 text-[clamp(28px,3.1vw,40px)] leading-[1.1] font-medium tracking-[-0.01em]">
            {values.title}
          </h2>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(250px,100%),1fr))] gap-4">
          {values.items.map((v) => (
            <div key={v.title} className="flex flex-col gap-2.5 rounded-[20px] bg-white p-7">
              <ValueIcon name={v.icon} />
              <h3 className="m-0 text-[20px] font-medium">{v.title}</h3>
              <p className="m-0 text-[16px] text-ink-700">{v.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
