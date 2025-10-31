import HeroSection from "@/components/HeroSection";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen">
      <HeroSection
        title="Privacy Policy"
        subtitle="How we collect, use, and protect your information"
        fullHeight={false}
      />

      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto prose prose-lg">
          <p className="text-muted-foreground mb-8">
            <strong>Last Updated:</strong> {new Date().toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>

          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-display font-bold mb-4">1. Introduction</h2>
              <p className="text-muted-foreground">
                Zapa Technologies Ltd ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-display font-bold mb-4">2. Information We Collect</h2>
              <p className="text-muted-foreground mb-4">
                We may collect information about you in a variety of ways. The information we may collect includes:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li><strong>Personal Data:</strong> Name, email address, phone number, and other contact information you provide when contacting us or requesting our services.</li>
                <li><strong>Usage Data:</strong> Information about how you access and use our website, including your IP address, browser type, pages visited, and time spent on pages.</li>
                <li><strong>Cookies and Tracking:</strong> We use cookies and similar tracking technologies to track activity on our website and hold certain information.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-display font-bold mb-4">3. How We Use Your Information</h2>
              <p className="text-muted-foreground mb-4">
                We use the information we collect in the following ways:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>To provide, operate, and maintain our services</li>
                <li>To improve, personalize, and expand our services</li>
                <li>To communicate with you about our services, updates, and promotional offers</li>
                <li>To process your transactions and manage your requests</li>
                <li>To analyze usage trends and preferences</li>
                <li>To detect, prevent, and address technical issues and security</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-display font-bold mb-4">4. Sharing Your Information</h2>
              <p className="text-muted-foreground mb-4">
                We may share your information in the following situations:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li><strong>With Service Providers:</strong> We may share your information with third-party vendors who perform services on our behalf, such as hosting, analytics, and customer support.</li>
                <li><strong>For Legal Reasons:</strong> We may disclose your information if required by law or in response to valid requests by public authorities.</li>
                <li><strong>Business Transfers:</strong> In connection with any merger, sale of company assets, financing, or acquisition of all or a portion of our business.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-display font-bold mb-4">5. Data Security</h2>
              <p className="text-muted-foreground">
                We implement appropriate technical and organizational security measures to protect your personal information. However, no method of transmission over the Internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-display font-bold mb-4">6. Your Data Protection Rights</h2>
              <p className="text-muted-foreground mb-4">
                Depending on your location, you may have the following rights:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>The right to access – You have the right to request copies of your personal data.</li>
                <li>The right to rectification – You have the right to request correction of inaccurate information.</li>
                <li>The right to erasure – You have the right to request deletion of your personal data.</li>
                <li>The right to restrict processing – You have the right to request restriction of processing your personal data.</li>
                <li>The right to data portability – You have the right to request transfer of your data to another organization.</li>
                <li>The right to object – You have the right to object to our processing of your personal data.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-display font-bold mb-4">7. Cookies</h2>
              <p className="text-muted-foreground">
                We use cookies to enhance your experience on our website. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, you may not be able to use some portions of our website.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-display font-bold mb-4">8. Third-Party Links</h2>
              <p className="text-muted-foreground">
                Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of these third-party sites. We encourage you to review the privacy policies of any third-party sites you visit.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-display font-bold mb-4">9. Children's Privacy</h2>
              <p className="text-muted-foreground">
                Our services are not intended for individuals under the age of 18. We do not knowingly collect personal information from children under 18. If you become aware that a child has provided us with personal information, please contact us.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-display font-bold mb-4">10. Changes to This Privacy Policy</h2>
              <p className="text-muted-foreground">
                We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-display font-bold mb-4">11. Contact Us</h2>
              <p className="text-muted-foreground mb-4">
                If you have any questions about this Privacy Policy, please contact us:
              </p>
              <ul className="list-none space-y-2 text-muted-foreground">
                <li><strong>Company:</strong> Zapa Technologies Ltd</li>
                <li><strong>Companies House Registration:</strong> 14719144</li>
                <li><strong>Address:</strong> 20 Chain Road, Manchester, M9 6GR, United Kingdom</li>
                <li><strong>Phone:</strong> +44 7861 669 500</li>
                <li><strong>Email:</strong> info@zapatechnologies.com</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
