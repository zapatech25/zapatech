import HeroSection from "@/components/HeroSection";

export default function TermsOfUse() {
  return (
    <div className="min-h-screen">
      <HeroSection
        title="Terms of Use"
        subtitle="Terms and conditions for using our services"
        fullHeight={false}
      />

      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto prose prose-lg">
          <p className="text-muted-foreground mb-8">
            <strong>Last Updated:</strong> {new Date().toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>

          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-display font-bold mb-4">1. Agreement to Terms</h2>
              <p className="text-muted-foreground">
                By accessing or using the website and services of Zapa Technologies Ltd ("Company," "we," "our," or "us"), you agree to be bound by these Terms of Use. If you do not agree to these terms, please do not use our website or services.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-display font-bold mb-4">2. Use of Our Services</h2>
              <p className="text-muted-foreground mb-4">
                You agree to use our services only for lawful purposes and in accordance with these Terms. You agree not to:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>Use our services in any way that violates any applicable law or regulation</li>
                <li>Engage in any conduct that restricts or inhibits anyone's use or enjoyment of our services</li>
                <li>Attempt to gain unauthorized access to any portion of our services or systems</li>
                <li>Use our services to transmit any harmful code, viruses, or malicious software</li>
                <li>Collect or harvest any personally identifiable information from our services without permission</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-display font-bold mb-4">3. Intellectual Property Rights</h2>
              <p className="text-muted-foreground">
                The content, features, and functionality of our website and services, including but not limited to text, graphics, logos, images, and software, are owned by Zapa Technologies Ltd and are protected by copyright, trademark, and other intellectual property laws. You may not reproduce, distribute, modify, or create derivative works without our express written permission.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-display font-bold mb-4">4. User Content</h2>
              <p className="text-muted-foreground">
                Any information, materials, or content you submit to us through our website or services remains your property. However, by submitting content, you grant us a non-exclusive, worldwide, royalty-free license to use, reproduce, and display such content for the purpose of providing our services.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-display font-bold mb-4">5. Services and Projects</h2>
              <p className="text-muted-foreground mb-4">
                When you engage us for software development, marketing, or other services:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>Specific terms will be outlined in a separate service agreement or contract</li>
                <li>Project scope, timelines, and deliverables will be mutually agreed upon</li>
                <li>Payment terms and schedules will be specified in the service agreement</li>
                <li>Intellectual property rights for custom work will be defined in the contract</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-display font-bold mb-4">6. Limitation of Liability</h2>
              <p className="text-muted-foreground">
                To the fullest extent permitted by law, Zapa Technologies Ltd shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly, or any loss of data, use, goodwill, or other intangible losses resulting from your use of our services.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-display font-bold mb-4">7. Disclaimer of Warranties</h2>
              <p className="text-muted-foreground">
                Our services are provided "as is" and "as available" without warranties of any kind, either express or implied. We do not warrant that our services will be uninterrupted, error-free, or completely secure.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-display font-bold mb-4">8. Indemnification</h2>
              <p className="text-muted-foreground">
                You agree to indemnify and hold harmless Zapa Technologies Ltd, its officers, directors, employees, and agents from any claims, damages, losses, liabilities, and expenses (including legal fees) arising out of your use of our services or violation of these Terms.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-display font-bold mb-4">9. Third-Party Links and Services</h2>
              <p className="text-muted-foreground">
                Our website may contain links to third-party websites or services. We are not responsible for the content, privacy policies, or practices of these third-party sites. Your use of third-party services is at your own risk.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-display font-bold mb-4">10. Modifications to Services</h2>
              <p className="text-muted-foreground">
                We reserve the right to modify, suspend, or discontinue any part of our services at any time without notice. We will not be liable to you or any third party for any modification, suspension, or discontinuation of our services.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-display font-bold mb-4">11. Governing Law</h2>
              <p className="text-muted-foreground">
                These Terms shall be governed by and construed in accordance with the laws of England and Wales, without regard to its conflict of law provisions. Any disputes arising from these Terms shall be subject to the exclusive jurisdiction of the courts of England and Wales.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-display font-bold mb-4">12. Changes to Terms</h2>
              <p className="text-muted-foreground">
                We reserve the right to update or modify these Terms at any time. We will notify you of any changes by posting the new Terms on this page and updating the "Last Updated" date. Your continued use of our services after any changes constitutes acceptance of the new Terms.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-display font-bold mb-4">13. Severability</h2>
              <p className="text-muted-foreground">
                If any provision of these Terms is found to be unenforceable or invalid, that provision will be limited or eliminated to the minimum extent necessary, and the remaining provisions will remain in full force and effect.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-display font-bold mb-4">14. Contact Information</h2>
              <p className="text-muted-foreground mb-4">
                If you have any questions about these Terms of Use, please contact us:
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
