import { COMPANY } from '../../company';
import { navigate } from '../../routes';
import { CompanyDetails } from './Company';

interface Policy {
  path: string;
  title: string;
  sections: [string, string][];
}

export const policies: Policy[] = [
  {
    path: '/shipping-policy',
    title: 'Shipping Policy',
    sections: [
      ['Delivery address', 'Enter your complete street address, PIN code and a reachable phone number. Delivery options depend on your location and the seller. Check your saved address before placing an order.'],
      ['Shipping charges', 'We offer free shipping on orders above ₹1,999. Review the shipping charge, discounts and final total at checkout before confirming your purchase.'],
      ['Dispatch and delivery', 'Independent sellers prepare and dispatch your items. Items from different sellers may arrive separately. Delivery estimates can change due to local conditions or courier delays. For cash on delivery, pay the amount due for each shipment when it arrives.'],
      ['Tracking and delays', 'Open Orders in your account and select the order to check each shipment. If a delivery is overdue or marked delivered but missing, report the order number, affected item and delivery date to us.'],
    ],
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy',
    sections: [
      ['Information we collect', 'When you register, shop or request a return, we collect details such as your name, email address, phone number, delivery addresses, order details and return reasons. Your account can also include saved products, browsing history and reviews.'],
      ['How we use and share information', 'We use these details to manage accounts, fulfil purchases, handle returns and maintain transaction records. Sellers and delivery partners receive the details needed to fulfil orders. Reviews you submit may be displayed publicly.'],
      ['Storage on your device', 'We use browser storage for guest bag items and sign-in sessions. A guest bag can merge into your account when you sign in. Sign out on shared devices. Clearing site data can remove your guest bag and sign you out.'],
      ['Managing your information', 'Use your account to update your profile or remove saved addresses. To request access, correction or deletion, write to the registered office below with your account email. Some transaction records may need to be retained for tax or dispute resolution purposes.'],
    ],
  },
  {
    path: '/returns-and-refunds',
    title: 'Returns & Refunds',
    sections: [
      ['Seven-day return window', 'Request a return within seven days of delivery of the affected item. Keep the product, tags, accessories and original packaging together while your request is reviewed.'],
      ['How to request a return', 'Sign in, open Orders and select your order. Choose “Request return” beside the item, describe the reason and submit. This option appears for delivered items once payment is recorded.'],
      ['Damaged, faulty or incorrect items', 'Describe what arrived and how it differs from your order. Keep photos of the product and packaging. If the return option is missing, report the issue with your order number and delivery date.'],
      ['Review and refunds', 'Check Returns in your account for the request status and any refund amount recorded. Follow the return instructions you receive before sending an item back. For a cash-on-delivery order, confirm the refund method and timing with us when the request is approved.'],
    ],
  },
  {
    path: '/terms-and-conditions',
    title: 'Terms & Conditions',
    sections: [
      ['Using the marketplace', 'These terms apply when you use FAUIEX CART to browse or buy from independent sellers. Provide accurate account and delivery information, keep your sign-in details private and use the store only for lawful purposes.'],
      ['Products and prices', 'Check the seller’s listing, size, colour, quantity and availability before ordering. Prices are in Indian rupees. Review discounts, delivery charges, taxes and the total at checkout.'],
      ['Orders and payment', 'By placing an order, you agree to pay the confirmed amount for the items delivered. Sellers may fulfil parts of your order separately. Check your order details for status updates and invoices.'],
      ['Reviews and content', 'Share honest reviews based on your own experience. Only submit content you have permission to share. Keep personal contact details and payment information out of public reviews.'],
      ['Other policies', 'Our Shipping Policy and Returns & Refunds page explain delivery and return procedures. Our Privacy Policy describes how we handle your information. These terms do not limit your rights under applicable consumer law.'],
    ],
  },
];

export default function PolicyPage({ policy }: { policy: Policy }) {
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-8 py-10 space-y-7">
      <h1 className="font-serif-ed text-4xl">{policy.title}</h1>
      {policy.sections.map(([heading, body]) => (
        <section key={heading}>
          <h2 className="font-semibold mb-2">{heading}</h2>
          <p className="text-sm leading-6">{body}</p>
        </section>
      ))}
      {policy.path === '/shipping-policy' && <button className="underline" onClick={() => navigate('/account/orders')}>View orders</button>}
      {policy.path === '/returns-and-refunds' && <div className="flex gap-5">
        <button className="underline" onClick={() => navigate('/account/orders')}>View orders</button>
        <button className="underline" onClick={() => navigate('/account/returns')}>Track returns</button>
      </div>}
      <section className="border-t border-brand-border pt-5 space-y-2">
        <h2 className="font-semibold">Contact FAUIEX CART</h2>
        <a href={COMPANY.website} className="underline text-sm">{COMPANY.website}</a>
        <CompanyDetails />
      </section>
    </article>
  );
}
