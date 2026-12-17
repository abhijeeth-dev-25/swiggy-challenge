import React from 'react';
import { MapPin, Bike, Plus, ShoppingBag, Utensils, Trash2 } from 'lucide-react';
import { Photo, Head, Action, Dietary, Verify } from './elements.jsx';
import { money } from './journey.mjs';
import { food } from '../fixtures/staged.js';

// An optional detour from Food in the scripted Dineout journey.
export const foodCopy = [
  ['A delivery option', 'Explore a biryani for one or return to Dineout for dinner with friends.'],
  ['A dish in the cart', 'Review the delivery total before checking out.'],
  ['All charges included', 'Packaging, taxes and delivery bring this meal to ₹344.'],
  ['Checkout preview', 'The delivery preview ends here. Continue to Dineout to book a table.'],
];
export default function Delivery({ stage, open }) {
  const back = () => open(stage - 1);
  return (
    <section className="md-page delivery">
      <Head
        title={['Food', 'Food', 'Your cart', 'Checkout'][stage]}
        back={back}
        aside={
          <button onClick={() => open(null)}>
            <Utensils size={17} /> Dineout
          </button>
        }
      />
      {stage < 2 ? (
        <>
          <div className="md-pad">
            <h2>{food.name}</h2>
            <p>
              {food.area} · {food.eta}
            </p>
            <Photo name="biryani" alt="Chicken biryani" />
            <h3>
              <Dietary veg={false} /> Chicken biryani
            </h3>
            <p>Fragrant basmati rice, chicken and a side of raita.</p>
            <div className="md-total">
              <b>One portion</b>
              <strong>{money(food.price)}</strong>
            </div>
            {stage === 1 && (
              <button className="md-remove" onClick={() => open(0)}>
                <Trash2 size={16} />
                Remove from cart
              </button>
            )}
          </div>
          {stage === 0 ? (
            <Action onClick={() => open(1)} icon={<Plus size={20} />}>
              Add to cart
            </Action>
          ) : (
            <Action onClick={() => open(2)} icon={<ShoppingBag size={20} />} amount={money(food.price)}>
              View cart
            </Action>
          )}
        </>
      ) : stage === 2 ? (
        <>
          <div className="md-pad">
            <div className="md-added">
              <Photo name="biryani" />
              <div>
                <b>Chicken biryani</b>
                <small>{food.name}</small>
              </div>
            </div>
            <div className="md-delivery">
              <MapPin size={22} />
              Home · {food.area}
            </div>
            <div className="md-delivery">
              <Bike size={22} />
              {food.eta}
            </div>
            <div className="md-breakdown">
              {[
                [food.price, 'Item total'],
                [food.fees, 'Packaging and taxes'],
                [food.delivery, 'Delivery'],
              ].map(([price, name]) => (
                <div key={name}>
                  {name}
                  <strong>{money(price)}</strong>
                </div>
              ))}
              <div>
                <b>To pay</b>
                <strong>{money(food.total)}</strong>
              </div>
            </div>
          </div>
          <Action onClick={() => open(3)}>Preview checkout</Action>
        </>
      ) : (
        <>
          <div className="md-paid">
            <Verify />
            <h2>Checkout preview</h2>
            <p>No order was placed.</p>
          </div>
          <div className="md-receipt">
            <div className="md-result">
              <b>Order total</b>
              <strong>{money(food.total)}</strong>
            </div>
            <div className="md-balance">1 item · {food.name}</div>
          </div>
          <Action onClick={() => open(null)} icon={<Utensils size={19} />}>
            Explore Dineout
          </Action>
        </>
      )}
    </section>
  );
}
