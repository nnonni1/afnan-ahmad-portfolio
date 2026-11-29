import Image from 'next/image';

export default function MamarBrand() {
  return <div className="mamar-brand">
    <Image className="mamar-symbol" src="/projects/mamar/logo-symbol.png" width={135} height={145} alt="" />
    <Image className="mamar-wordmark" src="/projects/mamar/logo-wordmark.png" width={1371} height={395} alt="ممر | MAMAR" />
  </div>;
}
