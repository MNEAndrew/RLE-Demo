export type PrivacySection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  paragraphsAfter?: string[];
  bulletsAfter?: string[];
  paragraphsFinal?: string[];
};

export const privacyPolicy = {
  title: "Privacy Policy",
  lastUpdated: "July 2023",
  sections: [
    {
      title: "Introduction",
      paragraphs: [
        'This privacy policy (the "Privacy Policy") describes how Resource Lighting and Energy, Inc. collects, uses, and shares your personal information when you visit our website www.resourcele.com, fill out our lead gen form on our Linkedin, or submit our website contact form. By visiting our website or filling out our lead gen form/contact form, you agree to this Privacy Policy.',
      ],
    },
    {
      title: "Personal Information",
      paragraphs: [
        "We may collect the following personal information from you when you fill out our lead gen form on Linkedin or our website contact form:",
      ],
      bullets: [
        "Your name",
        "Your job title",
        "Your company",
        "Your email address",
      ],
      paragraphsAfter: [
        "We collect the following information when you visit our website:",
      ],
      bulletsAfter: [
        "IP address: This is a unique identifier that is assigned to your computer when you connect to the internet. We use this information to track your visits to our website and to help us stay logged in.",
        "Browser type and language: We collect information about your browser type and language when you visit our website. This information is used to customize your experience on our website.",
        "Referrer URL: We collect the URL of the website that you came from before visiting our website. This information is used to track where your traffic is coming from.",
        "Date and time of visit: We collect the date and time of your visit to our website. This information is used to track how long you spend on our website and when you visit it.",
      ],
      paragraphsFinal: [
        "You can control how much personal information we collect by adjusting your privacy settings. You can also opt out of some of the data collection by using a privacy-focused browser extension.",
      ],
    },
    {
      title: "Website Cookies",
      paragraphs: [
        "Our website uses cookies to collect information about your browsing activity. Cookies are small text files that are stored on your computer or mobile device when you visit a website. They allow us to track your progress through our website and to remember your preferences.",
        "We use the following types of cookies on our website:",
      ],
      bullets: [
        "Essential cookies: These cookies are essential for the operation of our website. They allow you to browse our website and use its features.",
        "Analytical cookies: These cookies collect information about how you use our website. This information helps us to improve our website and to make it more user-friendly.",
        "Marketing cookies: These cookies are used to track your browsing activity on our website and on other websites. This information is used to show you targeted advertising.",
      ],
      paragraphsAfter: [
        "You can choose to disable cookies on your computer or mobile device. However, this may prevent you from using some of the features on our website.",
      ],
    },
    {
      title: "Google Analytics",
      paragraphs: [
        "We use Google Analytics to collect information about how you use our website. Google Analytics uses cookies to collect this information.",
        "Google Analytics also uses cookies to tell the difference between a bot and a person. This helps us to ensure that our website is only used by real people, and not by bots.",
        "You can opt out of Google Analytics by installing the Google Analytics Opt-out Browser Add-on.",
      ],
    },
    {
      title: "Children’s Privacy",
      paragraphs: [
        "Our Services do not address anyone under the age of 13. We do not knowingly collect personal identifiable information from children under 13. In the case we discover that a child under 13 has provided us with personal information, we immediately delete this from our servers. If you are a parent or guardian and you are aware that your child has provided us with personal information, please contact us so that we will be able to take any necessary actions.",
      ],
    },
    {
      title: "How We Use Your Personal Information",
      paragraphs: ["We use the personal information you provide to:"],
      bullets: [
        "Send you emails about our products and services.",
        "Contact you to schedule a meeting to learn more about our products and services.",
        "Improve our marketing campaigns.",
      ],
    },
    {
      title: "Sharing Your Personal Information",
      paragraphs: [
        "We will not share your personal information with anyone outside of our organization, except in the following circumstances:",
      ],
      bullets: [
        "Third-Party Vendors: We may share your personal information with third-party vendors who help us to deliver our products and services to you. These vendors are bound by our privacy policy and are not allowed to use your information for any other purpose.",
        "To comply with the law: We may share your personal information if we are required to do so by law, such as in response to a subpoena or court order.",
        "To protect our rights: We may share your personal information if we believe that it is necessary to protect our rights, such as to enforce our terms of service or to protect our intellectual property rights.",
      ],
      paragraphsAfter: [
        "In all other cases, we will not share your personal information with anyone outside of our organization. We take your privacy very seriously and we will only share your information with others when it is absolutely necessary.",
      ],
    },
    {
      title: "Your Rights",
      paragraphs: ["You have the right to:"],
      bullets: [
        "Request access to your personal information.",
        "Request that we correct any inaccurate personal information.",
        "Request that we delete your personal information.",
      ],
      paragraphsAfter: [
        "To exercise your rights, please contact us at info@resourcele.com or call 844-571-2667",
      ],
    },
    {
      title: "Data Retention Policy",
      paragraphs: [
        "We will retain your personal information for the following periods of time:",
      ],
      bullets: [
        "Contact information: We will retain your contact information (such as your name, email address, and phone number) for as long as you are a customer of Resource Lighting and Energy, Inc., or if we need it to provide you with our services.",
        "Marketing data: We will retain marketing data (such as your email address and browsing activity) for as long as you have opted in to receive marketing communications from us.",
      ],
      paragraphsAfter: [
        "After the retention periods have expired, we will delete your personal information unless we are required to keep it for longer by law.",
        "We may also retain your personal information for longer periods of time if we need it for legal purposes, such as to resolve disputes or to comply with legal requirements.",
        "We will take all reasonable steps to ensure that your personal information is deleted securely.",
      ],
    },
    {
      title: "Links to Other Websites",
      paragraphs: [
        "Our website may contain links to other websites. These websites have their own privacy policies, and we are not responsible for their privacy practices.",
      ],
    },
    {
      title: "Changes to This Privacy Policy",
      paragraphs: [
        "We may update this Privacy Policy from time to time. The most current version of the Privacy Policy will always be posted on our website.",
      ],
    },
    {
      title: "Contact Us",
      paragraphs: [
        "If you have any questions about this Privacy Policy, please contact us at info@resourcele.com or call 844-571-2667.",
      ],
    },
  ] satisfies PrivacySection[],
};
