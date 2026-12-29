'use client';
import { publicPath } from '@/lib/publicPath';

import Link from 'next/link';
import { T } from '@/components/ui/T';
import { SliderControls } from '@/components/ui/SliderControls';
import { useTradeNetwork } from '@/lib/useTradeNetwork';

export function TradeNetwork() {
  const nt = useTradeNetwork();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px 28px', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          {nt.tabs.map((t, idx) => (
            <button key={idx} type="button" className="ch" aria-pressed={t.on} onClick={t.pick}>{t.name}</button>
          ))}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 24px', fontSize: '14px', color: 'var(--m1)' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <svg width="40" height="6" aria-hidden="true">
              <path d="M2 3H38" style={{ stroke: 'var(--r1)' }} strokeWidth="3" strokeDasharray="9 7" strokeLinecap="round" />
            </svg>
            <T fa="تأمین به تهران" en="Supply to Tehran" />
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <svg width="40" height="6" aria-hidden="true">
              <path d="M2 3H38" style={{ stroke: 'var(--r2)' }} strokeWidth="3" strokeDasharray="2 8" strokeLinecap="round" />
            </svg>
            <T fa="تهران به بازار" en="Tehran to market" />
          </span>
        </div>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '22px', alignItems: 'stretch' }}>
        <div className="cd" dir="ltr" style={{ flex: '999 1 700px', minWidth: '0', overflowX: 'auto', background: 'var(--mb)' }}>
          <div style={{ position: 'relative', minWidth: '760px', aspectRatio: '1200 / 760' }}>
            <img className="mp" src={publicPath('/images/map.svg')} alt="" style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }} />
            <svg viewBox="0 0 1200 760" style={{ position: 'absolute', inset: '0', width: '100%', height: '100%' }} aria-hidden="true">
              <path d="M418,462.2L419.1,463L443.2,478.7L443.7,483.1L453.3,490.8L450.3,500.3L450.8,504.6L455,507.4L455.3,509.4L453.5,514L453.9,516.4L453.6,520.1L455.9,524.9L458.8,532.4L461.2,534.1L456.1,538.6L448.9,541.6L445,541.4L442.7,543.7L438.1,544L436.4,544.9L428.4,542.8L423.5,543.4L421.4,532.9L419,529.3L417.7,527.2L411.2,525.8L407.4,523.5L403.1,522.2L400.5,520.9L397.7,518.9L393.9,509.2L390,505L388.6,500.5L389.2,496.5L387.9,489.4L390.6,489.1L393,486.3L395.6,482.3L397.2,480.7L397.1,478.2L395.7,476.4L395.3,473.4L397.2,472.5L397.5,467.9L394.9,463.6L397.2,462.7L404.5,462.8Z" style={{ fill: 'var(--hc)', opacity: '.5' }} stroke="none" />
              <path d="M393.3,624.8L384.4,630.5L379,636.3L377.2,641.4L375.5,644.3L372,644.9L371.2,648.6L370.7,651L366.7,652.9L361.5,652.5L358.2,650.3L355.4,649.4L352.4,651.2L351.2,654.9L348.3,657.2L345.4,660.6L340.9,661.4L339.2,658.7L339.4,654L334.9,646.7L333.1,645.5L331.3,623L337.7,622.7L336,595.2L340.9,595L350.8,592.3L353.4,595.4L357.4,592.4L359.4,592.4L363,590.7L364.2,591.2L367.1,597.4L368.5,598.8L370.8,603.2L378.6,611.7L381.5,612.5L381.6,615.3L383.8,620.2L388.9,621.3Z" style={{ fill: 'var(--hc)', opacity: '.5' }} stroke="none" />
              <path d="M397.7,518.9L400.5,520.9L403.1,522.2L407.4,523.5L411.2,525.8L414.3,529.2L416.2,535.7L415.1,537.8L414,544L415.4,550.4L413.4,553.1L411.6,560.2L415.2,562.2L395.4,568.6L396.3,574.1L391.3,575.1L387.7,578.2L387.1,580.9L384.7,581.5L379.3,587.8L376,592.8L373.8,593L371.6,592.1L364.2,591.2L363,590.7L362.9,590L360.3,588.3L356,587.8L350.7,589.6L346.2,584.8L341.4,578.5L340.6,554L354.3,554.1L353.7,551.4L354.5,548.5L353.2,544.9L353.9,541.2L353.1,538.8L355.4,539L355.8,541.4L358.9,541.2L363.1,541.9L365.4,545.4L370.8,546.5L374.7,544.1L376.3,548.1L381.4,549.2L384,552.4L386.8,556.7L391.8,556.7L391,548.4L389.3,549.8L384.6,546.8L382.7,545.5L383.3,537.8L384.2,528.7L382.7,525.3L384.4,520.4L386.2,519.4L395,518.2Z" style={{ fill: 'var(--hc)', opacity: '.5' }} stroke="none" />
              <path d="M423.5,543.4L428.4,542.8L436.4,544.9L438.1,544L442.7,543.7L445,541.4L448.9,541.6L456.1,538.6L461.2,534.1L462.4,537.6L462.3,545.2L463.2,552L463.7,564L465,567.8L463.2,573.3L460.8,578.6L456.7,583.4L450.9,586.3L443.6,590.1L436.5,598.3L434.1,599.8L429.8,605.2L427.1,607L426.8,612.5L430.2,618.4L431.7,622.9L431.9,625.2L433,624.8L433.2,632.4L432.3,636L433.9,637.3L433.1,640.5L430.6,643.3L425.4,645.9L417.9,650.1L415.3,652.9L416,656.2L417.7,656.7L417.4,660.8L412.5,660.7L411.7,657.3L410.6,653.8L409.9,651L410.5,642.4L408.5,636.9L404.7,626.1L411.1,617.3L412.5,611.7L413.5,611L414,606.5L412.8,604.2L412.9,598.4L413.9,593.1L413.5,583.3L410,580.9L406.8,580.3L405.4,578.4L402.3,576.8L396.8,576.9L396.3,574.1L395.4,568.6L415.2,562.2L419,565.9L420.8,565.2L423.5,567.2L424,570.3L422.7,573.8L423.4,579.3L427.8,584L429.7,578.7L432.4,577.1L431.5,567.2L428.6,561.6L426.2,559.1L423.9,559.2L421.8,549.2Z" style={{ fill: 'var(--hc)', opacity: '.5' }} stroke="none" />
              <path d="M522.4,550.7L524.1,554L525.8,559L527,568.3L528.8,571.9L528.2,575.6L527.1,577.9L524.8,573.3L523.6,575.6L524.9,581.3L524.4,584.6L522.6,586.4L522.3,592.9L519.9,601.9L516.9,612.5L513.3,627.1L511.1,637.9L508.4,646.8L503.3,648.7L497.7,651.9L494,650L488.8,647.2L486.8,643.1L486.2,636.3L483.7,630.1L482.9,624.6L483.8,619L486.8,617.7L486.7,615.1L489.7,609.2L490.1,604.3L488.5,600.7L487.1,595.8L486.4,588.7L488.6,584.4L489.4,579.5L492.6,579.2L496.3,577.6L498.7,576.3L501.5,576.2L505.2,571.8L510.5,567L512.4,563.2L511.5,559.9L514.3,560.8L517.8,555.4L517.9,550.8L520,547.4Z" style={{ fill: 'var(--hc)', opacity: '.5' }} stroke="none" />
              <path d="M519.1,224.4L515.7,220.3L515.8,216.2L513.8,216.2L515,210.6L512,204.7L504.5,200.5L500.5,193.2L502.2,187.1L505.5,184.5L505.2,180L501.2,177.7L497.7,168.5L494.7,162.3L496,159.9L494.6,151.1L499,148.9L499.8,151.8L502.7,155.4L506.8,156.4L509.1,156.2L516.6,150.5L518.9,149.9L520.6,152.2L518.4,156L522,160L523.6,159.6L525.3,165.3L531.1,166.9L535.2,170.8L544,172.1L553.8,170.1L554.4,168.2L559.9,166.8L564.4,162.4L568.5,162.6L571.2,161.1L575.6,161.9L582.4,165.8L587.3,166.6L594.4,173.4L599,173.7L599.5,180.2L596.9,189.8L595.2,195.4L597.9,196.6L595.2,200.8L597.3,207L597.7,211.9L602.5,213.2L603,218.1L597.3,225.2L600.4,229.2L603,233.9L609.1,237.3L609.3,244.1L612.3,245.4L612.9,248.9L603.6,252.9L601.2,261.9L589.1,259.6L582.1,257.8L574.8,256.8L572.2,247.3L569.2,245.9L564.2,247.3L557.7,251L549.9,248.5L543.5,242.5L537.4,240.3L533.4,233L529,222.7L525.5,223.9L521.6,221.4Z" style={{ fill: 'var(--hi)' }} stroke="none" />
              <path d="M914.6,315L909.1,312.6L908.4,306L911.3,302.5L918.3,300.3L922,300.5L923.7,303.5L921.1,306.8L920,311.3ZM715,128.7L714.2,124.4L718.2,122.4L711.9,109.2L723.5,106.2L726.4,104.5L729.5,91L741.4,93.5L744.4,90.1L743.9,82.6L748.6,81.9L752.6,76.9L754.8,76.3L756.9,81.5L762.3,85.5L771,88.3L775.9,94.3L774.7,103.2L777.2,106.4L784.4,107.7L792.6,108.8L800.5,113.5L804.3,114.4L807.9,121.4L812.1,125.9L818.7,125.7L831.4,127.4L839.3,126.4L845.5,127.5L855.1,132.1L862.5,132.1L865.5,134.5L872,130.4L881.3,127.7L890.3,127.5L896.9,124.8L900.5,120.7L904.2,118.1L902.7,115.6L900.2,112.7L902.4,107.8L905.9,108.5L912.3,110L917.5,106L925.9,103.1L929.1,98.1L932.8,96L941.2,95L946,95.8L946,93.1L939.4,87.9L934.1,85.5L930.2,88.3L924.1,87.1L921,88L918.8,85L921.1,77.5L922.6,71.9L930.2,74.7L937.2,70L936.3,66.7L939.3,58.9L941.9,56.5L940.6,52.5L937,50.7L940.6,47.1L947.3,45.8L954.8,45.6L964,47.8L969.9,50.5L975.8,57.9L978.9,61L982.3,65.6L986.7,72.9L997.6,75.2L1006.1,80.5L1010.7,87.6L1019.6,87.6L1023.8,84.6L1032.8,82.4L1031.9,89.2L1030.4,91.9L1030.9,100.1L1029.1,107.5L1021.4,106.2L1017.1,108.8L1020.4,115.3L1022,124.3L1019,124.5L1020,128.4L1015,123.9L1013.6,128.2L1005.1,131.5L1007,135.5L1001.7,135.2L998.3,132.8L995.4,138.2L989.6,142.4L985.7,147.3L977.6,149.5L973.8,153.1L967.6,155.2L970.2,151.6L968.3,148.6L972,143.5L968,139.5L963.2,142.2L957.4,147.5L954.6,152.5L948.7,152.8L946.2,156.4L950.4,161.6L955.7,162.9L956.5,166.3L961.9,168.6L967.8,163.1L973.8,166.1L977.9,166.3L979.6,170.3L971.3,172.5L969.1,176.6L963.8,180.5L961.5,185.9L969,190.1L972.7,197.7L977.7,204.8L982.9,210.8L983.7,216.5L980.1,218.6L982.2,222.7L986.3,225.1L986.3,231.4L985.5,237.6L982.1,238.2L978.5,246.6L974.6,256.8L969.7,266L961.6,273.1L953.3,279.6L946.1,280.5L942.5,283.9L940,281.4L936.7,285.3L928,289.1L921.2,290.3L919.7,298.5L916.1,298.9L913.9,293.3L915.2,290.3L906.3,287.9L903.3,289.1L896.6,287.1L893.3,284L894,279.5L887.9,278.1L884.6,275.2L879.4,279.3L873.2,280.2L868,280.2L864.7,282.1L861.4,283.2L863,292L859.5,291.8L858.8,290L858.4,286.8L853.8,289.1L850.9,287.6L845.9,284.7L847.3,278.3L843.1,276.8L841.1,269.7L834.4,271L834.5,261.8L840.1,255.4L839.8,249L839.1,243.1L836.2,241.3L833.7,236.7L830,237.3L823,236.1L824.9,232.9L821.5,228.1L817.2,231.3L811.7,229.4L804.8,234.3L799.4,240.1L794.3,241.1L791.4,239L788,238.8L783.3,237L780,239L776.1,244.7L775.2,238.6L771.4,240.3L763.9,239.5L756.6,237.7L751.2,234.3L746.2,232.8L743.8,229.1L740.2,228L733.5,222.9L728.3,220.6L725.7,222.4L716.7,217L710.2,212.1L708.1,203.6L712.7,204.6L712.7,200.7L710,196.7L710.3,190.4L703.2,181.4L692.8,178.3L690.7,172.4L685.9,168.8L684.7,166.6L683.6,162.2L683.7,159.2L679.9,157.4L677.9,158.2L676.1,151.1L677.7,149.3L676.8,147.5L682.5,143.9L686.7,142.4L693.2,143.5L695.2,138.6L703,137.6L705,134.6L714.3,130.5Z" style={{ fill: 'var(--hc)', opacity: '.5' }} stroke="none" />
              <path d="M381.2 554.8Q557 408 538.4 179.8" fill="none" style={{ stroke: 'var(--r1)' }} strokeWidth={nt.w.zambia} strokeOpacity={nt.o.zambia} strokeDasharray="9 7" strokeLinecap="round" className="rt" />
              <path d="M453 555.5Q458 359 538.4 179.8" fill="none" style={{ stroke: 'var(--r1)' }} strokeWidth={nt.w.mozambique} strokeOpacity={nt.o.mozambique} strokeDasharray="9 7" strokeLinecap="round" className="rt" />
              <path d="M495.6 629.5Q400 394 538.4 179.8" fill="none" style={{ stroke: 'var(--r1)' }} strokeWidth={nt.w.madagascar} strokeOpacity={nt.o.madagascar} strokeDasharray="9 7" strokeLinecap="round" className="rt" />
              <path d="M438.6 482.5Q519 341 538.4 179.8" fill="none" style={{ stroke: 'var(--r1)' }} strokeWidth={nt.w.tanzania} strokeOpacity={nt.o.tanzania} strokeDasharray="9 7" strokeLinecap="round" className="rt" />
              <path d="M363.9 643.4Q646 485 538.4 179.8" fill="none" style={{ stroke: 'var(--r1)' }} strokeWidth={nt.w.botswana} strokeOpacity={nt.o.botswana} strokeDasharray="9 7" strokeLinecap="round" className="rt" />
              <path d="M584.5 175.9Q563 201 538.4 179.8" fill="none" style={{ stroke: 'var(--r1)' }} strokeWidth={nt.w.neyshabur} strokeOpacity={nt.o.neyshabur} strokeDasharray="9 7" strokeLinecap="round" className="rt" />
              <path d="M715.3 169Q630 224 538.4 179.8" fill="none" style={{ stroke: 'var(--r1)' }} strokeWidth={nt.w.hotan} strokeOpacity={nt.o.hotan} strokeDasharray="9 7" strokeLinecap="round" className="rt" />
              <path d="M538.4 179.8Q735 236 936.3 277.2" fill="none" style={{ stroke: 'var(--r2)' }} strokeWidth={nt.w.guangzhou} strokeOpacity={nt.o.guangzhou} strokeDasharray="2 8" strokeLinecap="round" className="rt" />
              <path d="M538.4 179.8Q765 126 981 214.6" fill="none" style={{ stroke: 'var(--r2)' }} strokeWidth={nt.w.shanghai} strokeOpacity={nt.o.shanghai} strokeDasharray="2 8" strokeLinecap="round" className="rt" />
              <path d="M538.4 179.8Q730 60 937.6 147.5" fill="none" style={{ stroke: 'var(--r2)' }} strokeWidth={nt.w.beijing} strokeOpacity={nt.o.beijing} strokeDasharray="2 8" strokeLinecap="round" className="rt" />
            </svg>
            <div style={{ position: 'absolute', left: '44.87%', top: '23.66%', transform: 'translate(-50%, -50%) rotate(45deg)', width: '22px', height: '22px', background: '#fff', border: '5px solid var(--ac)', boxShadow: '0 2px 8px rgba(0,0,0,.3)' }} />
            <span style={{ position: 'absolute', left: '44.87%', top: '15.6%', transform: 'translateX(-60%)', fontWeight: 800, fontSize: '16px', color: 'var(--at)', textShadow: '0 0 3px var(--hl), 0 0 3px var(--hl), 0 0 6px var(--hl), 0 1px 8px var(--hl)' }}>
              <T fa="تهران" en="Tehran" />
            </span>
            {nt.pins.map((p, idx) => (
              <button key={idx} type="button" onClick={p.pick} aria-pressed={p.on} style={{ position: 'absolute', left: p.x, top: p.y, transform: `translate(-50%, ${p.ty})`, minWidth: '44px', minHeight: '44px', padding: p.pd, border: '0', background: 'transparent', color: 'var(--tx)', font: '600 14px/1.2 Vazirmatn, sans-serif', cursor: 'pointer', display: 'flex', flexDirection: p.fd, alignItems: 'center', gap: '4px', whiteSpace: 'nowrap', textShadow: '0 0 3px var(--hl), 0 0 3px var(--hl), 0 0 6px var(--hl), 0 1px 8px var(--hl)' }}>
                <span style={{ width: '18px', height: '18px', borderRadius: '50%', background: p.c, border: '3px solid #fff', boxShadow: `0 0 0 ${p.r} ${p.c}, 0 2px 6px rgba(0,0,0,.35)` }} />
                {p.name}
              </button>
            ))}
          </div>
        </div>
        <aside className="dk da" aria-label="تأمین‌کننده‌ها و بازارها / Suppliers and markets" style={{ flex: '1 1 310px', borderRadius: '28px', padding: '26px', display: 'flex', flexDirection: 'column', gap: '16px', overflow: 'hidden' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px' }}>
            <span style={{ color: 'var(--gt)', fontWeight: 600 }}>{nt.role}</span>
            <SliderControls prev={nt.prev} next={nt.next} count={nt.count} prevLabel="قبلی / Previous" nextLabel="بعدی / Next" />
          </div>
          <div className={nt.an} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ flex: 1, minHeight: '210px', borderRadius: '22px', background: 'radial-gradient(circle at 50% 45%, #fff, #eef2f0)', display: 'grid', placeItems: 'center' }}>
              <img className="gm" src={nt.img} alt={nt.gemName} style={{ width: '178px', height: '178px' }} />
            </div>
            <h3 className="h" style={{ fontSize: '32px', marginTop: '8px' }}>{nt.country}</h3>
            <span style={{ fontSize: '17px' }}>{nt.city}</span>
            <span style={{ color: 'var(--m1)', fontSize: '15px' }}>{nt.route}</span>
          </div>
          <Link href={nt.href} className="b">{nt.more}</Link>
        </aside>
      </div>
      <div role="group" aria-label="سنگ‌ها و تأمین‌کننده‌ها / Stones and suppliers" style={{ display: 'flex', gap: '10px', overflowX: 'auto', padding: '4px' }}>
        {nt.slides.map((x, idx) => (
          <button key={idx} type="button" className="th" aria-pressed={x.on} onClick={x.pick} style={{ flex: '1 0 104px' }}>
            <img src={x.img} alt="" style={{ width: '58px', height: '58px', objectFit: 'contain' }} />
            <span style={{ fontWeight: 700 }}>{x.gem}</span>
            <span style={{ fontSize: '13px', color: 'var(--m1)' }}>{x.place}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
