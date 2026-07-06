"use client";
import Banner from "../components/common/Banner";

export default function TermsPage() {
  return (
    <>
    <Banner title="Terms & Conditions" subtitle="Learn how we handle your data and protect your privacy." />
    <div className="container mx-auto px-4 py-16 max-w-4xl">
      <h1 className="text-4xl font-bold mb-6">Terms & Conditions</h1>

      <p className="mb-4">
        Welcome to our website. These Terms and Conditions outline the rules and regulations for
        the use of our site. By accessing this website, we assume you accept these terms. Do not
        continue to use the website if you do not agree to all of the terms stated on this page.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">Intellectual Property</h2>
      <p className="mb-4">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. All content on this website,
        including text, images, graphics, logos, and software, is the property of the website
        owner and is protected by international copyright laws.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">User Responsibilities</h2>
      <p className="mb-4">
        You agree not to use the website in any way that causes damage to the website or impairs
        the availability or accessibility of it. You must not use our website for any fraudulent,
        unlawful, or harmful purpose.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">Limitation of Liability</h2>
      <p className="mb-4">
        In no event shall the website or its owners be liable for any damages arising out of or
        in connection with your use of this website. This includes, without limitation, direct
        loss, loss of business or profits, damage to data, or any other indirect or consequential
        loss.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">Third-Party Links</h2>
      <p className="mb-4">
        Our website may contain links to third-party websites. We have no control over the content
        or privacy practices of these websites and accept no responsibility for them or for any
        loss or damage that may arise from your use of them.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">Termination</h2>
      <p className="mb-4">
        We reserve the right to terminate your access to the site at any time, without notice, for
        any reason whatsoever, including without limitation if you breach the Terms.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">Governing Law</h2>
      <p className="mb-4">
        These terms shall be governed and interpreted in accordance with the laws of your
        jurisdiction, and you submit to the exclusive jurisdiction of the courts in that location.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">Changes to Terms</h2>
      <p className="mb-4">
        We may update our Terms and Conditions from time to time. Any changes will be posted on
        this page. Your continued use of the website after such changes constitutes your agreement
        to the new terms.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">Contact Us</h2>
      <p className="mb-4">
        If you have any questions about these Terms and Conditions, please contact us at
        <strong> support@example.com</strong>.
      </p>
    </div>
    </>
  );
}
