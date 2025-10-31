import ServiceCard from '../ServiceCard';
import { Code } from 'lucide-react';
import serviceImage from '@assets/generated_images/Custom_software_development_service_8f982995.png';

export default function ServiceCardExample() {
  return (
    <div className="max-w-sm">
      <ServiceCard
        icon={Code}
        title="Custom Software Development"
        description="Advanced custom applications tailored to your business needs"
        features={[
          "Retail & Ecommerce Solutions",
          "Hospitality Management Systems",
          "Healthcare Applications",
          "Scalable Architecture"
        ]}
        image={serviceImage}
      />
    </div>
  );
}
