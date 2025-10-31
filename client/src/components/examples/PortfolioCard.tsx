import PortfolioCard from '../PortfolioCard';
import portfolioImage from '@assets/generated_images/Ecommerce_portfolio_example_f0d655ce.png';

export default function PortfolioCardExample() {
  return (
    <div className="max-w-sm">
      <PortfolioCard
        name="Hubstix"
        url="https://www.hubstix.com"
        industry="Ecommerce"
        image={portfolioImage}
      />
    </div>
  );
}
