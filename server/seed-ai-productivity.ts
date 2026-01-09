import { getUncachableStripeClient } from './stripeClient';

async function seedAIProductivityProduct() {
  const stripe = await getUncachableStripeClient();

  // Check if product already exists
  const existingProducts = await stripe.products.search({
    query: "name:'AI for Everyday Productivity'"
  });

  if (existingProducts.data.length > 0) {
    console.log('AI for Everyday Productivity product already exists:', existingProducts.data[0].id);
    
    // Get its price
    const prices = await stripe.prices.list({
      product: existingProducts.data[0].id,
      active: true,
    });
    
    if (prices.data.length > 0) {
      console.log('Price:', prices.data[0].id, '- $' + (prices.data[0].unit_amount! / 100));
    }
    return;
  }

  // Create the product
  const product = await stripe.products.create({
    name: 'AI for Everyday Productivity',
    description: 'A comprehensive guide to working smarter with AI. Learn practical skills to use AI tools effectively in your daily life and work.',
    images: [],
    metadata: {
      type: 'digital_product',
      category: 'ebook',
      format: 'pdf',
    }
  });

  console.log('Created product:', product.id);

  // Create the price ($19.99 one-time)
  const price = await stripe.prices.create({
    product: product.id,
    unit_amount: 1999,
    currency: 'usd',
    metadata: {
      display_name: 'AI for Everyday Productivity Guide',
    }
  });

  console.log('Created price:', price.id, '- $19.99');
  console.log('\nProduct setup complete!');
  console.log('Product ID:', product.id);
  console.log('Price ID:', price.id);
}

seedAIProductivityProduct()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error('Error seeding product:', error);
    process.exit(1);
  });
