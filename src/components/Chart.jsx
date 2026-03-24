export default function Chart({ token }) {
  const chartUrl = `https://dexscreener.com/solana/${token.pairAddress}?embed=1&theme=light&info=0`;
  
  return (
    <section className="chart" id="chart">
      <h2 className="chart__title animate-in">
        📈 Live Chart
      </h2>

      <div className="chart__frame animate-in delay-1">
        <iframe
          src={chartUrl}
          title="Otome Price Chart"
          loading="lazy"
          allowFullScreen
        />
      </div>
    </section>
  );
}
