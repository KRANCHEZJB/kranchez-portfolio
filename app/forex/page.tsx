import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { TradingViewChart } from "@/components/tradingview-chart";
import { Activity, BarChart3, BrainCircuit, CandlestickChart, Compass, Gauge, ShieldCheck } from "lucide-react";

const stages = [
  ["01", "Market intelligence", "Economic calendar, macroeconomic releases, gold-market context and relevant research."],
  ["02", "Options & volatility", "Options positioning, calls and puts, strike context, implied volatility and historical volatility."],
  ["03", "Options Greeks", "Delta, Gamma, Theta and Vega as measures of option sensitivity — not standalone directional guarantees."],
  ["04", "Sentiment & strength", "CNN Fear & Greed as a sentiment reference, Investing.com research and FXBlue currency-strength context."],
  ["05", "Multi-timeframe price action", "Higher-timeframe bias, market structure, swing points, liquidity, POIs and confirmation on execution timeframes."],
  ["06", "Risk & review", "Position sizing, predefined invalidation, risk/reward planning, trade journaling and performance review."]
];

export default function ForexPage() {
  return <>
    <PageHero kicker="XAUUSD · MARKET RESEARCH" title="A structured approach to the gold market." intro="My XAUUSD process combines options-market context, volatility, Greeks, sentiment, currency strength, quantitative research and price-action analysis. This page documents a methodology — it is not a signal service or a promise of trading returns."/>
    <section className="container section-block">
      <div className="section-topline"><div><div className="eyebrow">TRADINGVIEW · FOREXCOM:XAUUSD</div><h2 className="section-title small-title">Gold / U.S. Dollar</h2></div><span className="status-pill">External live chart</span></div>
      <div className="market-panel forex-chart-panel"><div className="chart-frame forex-chart"><TradingViewChart/></div><p className="market-footnote">Chart supplied by TradingView. Feed availability, delayed data and quote differences depend on provider and account access.</p></div>
    </section>
    <section className="muted-band"><div className="container section-block"><SectionHeading kicker="RESEARCH TOOLKIT" title="Multiple lenses, one instrument."/><div className="capability-grid four-grid">
      <article className="capability-card"><BarChart3/><h3>Options & volatility</h3><p>Investing.com and Barchart research, implied volatility and options context.</p></article>
      <article className="capability-card"><Gauge/><h3>Options Greeks</h3><p>Delta, Gamma, Theta and Vega to understand option sensitivities.</p></article>
      <article className="capability-card"><Activity/><h3>Sentiment & strength</h3><p>CNN Fear & Greed and FXBlue currency-strength observations.</p></article>
      <article className="capability-card"><CandlestickChart/><h3>Price action</h3><p>Market structure, liquidity, swing points and multi-timeframe analysis.</p></article>
    </div></div></section>
    <section className="container section-block"><SectionHeading kicker="ANALYTICAL WORKFLOW" title="From context to execution." description="A repeatable sequence helps separate market context, confirmation and trade risk."/><div className="workflow-list">{stages.map(([n,title,text]) => <div className="workflow-row" key={n}><span className="workflow-number">{n}</span><div><h3>{title}</h3><p>{text}</p></div></div>)}</div><div className="notice-panel"><div className="notice-title"><ShieldCheck size={18}/> Risk disclosure</div><p>Leveraged forex and gold trading involve substantial risk. Options indicators, sentiment measures and technical patterns are uncertain inputs, not guarantees. This portfolio is educational and documents personal research; it does not provide investment advice or trade recommendations.</p></div></section>
    <section className="container section-block split-feature"><div><div className="eyebrow">QUANTITATIVE RESEARCH</div><h2 className="section-title">Python as an analytical engine.</h2><p className="body-copy">Python will support data preparation, statistical exploration, volatility calculations, strategy research, backtesting experiments and visual reporting. The term “quantum strategy” will be documented as your named strategy framework; any actual quantum-computing implementation will be identified separately if developed.</p></div><div className="feature-metrics"><div><span><BrainCircuit size={17}/></span><strong>Research & modelling</strong><small>NumPy · Pandas · SciPy</small></div><div><span><Compass size={17}/></span><strong>Strategy evaluation</strong><small>Backtesting · Validation · Risk metrics</small></div></div></section>
  </>;
}
