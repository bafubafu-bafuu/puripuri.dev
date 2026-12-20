export default function AboutSection() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <h1 className="section-title" id="about-title">
        About
      </h1>
      <div className="section-content about-copy">
        <p>ライブ配信アプリのWeb・サーバーエンジニアをしています。</p>
        <p>
          フロントエンドはTypeScriptとNext.js・React、バックエンドはGo・MySQLを使っています。インフラにはAWSを利用しています。
        </p>
      </div>
    </section>
  );
}
