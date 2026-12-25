"use client";

import { useState } from "react";
import DemoFrame, { type DemoProps } from "./DemoFrame";

const stages = [
  { name: "Packing", next: "Mark shipped" },
  { name: "Shipped", next: "Mark delivered" },
  { name: "Delivered", next: "Reopen" },
];

const firstOrders = [
  { id: "A-1041", item: "Rice, 40 bags", stage: 0 },
  { id: "A-1042", item: "Cotton, 12 rolls", stage: 1 },
  { id: "A-1043", item: "Tiles, 90 boxes", stage: 0 },
];

const LiveOrders = ({ startOpen }: DemoProps) => {
  const [warehouse, setWarehouse] = useState(firstOrders);
  const [office, setOffice] = useState(firstOrders);
  const [isLive, setIsLive] = useState(true);
  const [waiting, setWaiting] = useState(0);
  // Restarts the moving light on each update.
  const [updates, setUpdates] = useState(0);
  const [message, setMessage] = useState("Both screens show the same orders");

  const sendToOffice = (orders: typeof firstOrders) => {
    setOffice(orders);
    setWaiting(0);
    setUpdates((count) => count + 1);
  };

  const advance = (id: string) => {
    const next = warehouse.map((order) =>
      order.id === id ? { ...order, stage: (order.stage + 1) % stages.length } : order,
    );
    const stage = stages[next.find((order) => order.id === id)?.stage ?? 0].name.toLowerCase();
    setWarehouse(next);

    if (isLive) {
      sendToOffice(next);
      setMessage(`${id} is ${stage} on both screens`);
    } else {
      setWaiting((count) => count + 1);
      setMessage(`${id} is ${stage}, but the office doesn't know yet`);
    }
  };

  const catchUp = () => {
    sendToOffice(warehouse);
    setMessage("The office is up to date again");
  };

  const toggleLive = () => {
    if (!isLive && waiting > 0) catchUp();
    setIsLive(!isLive);
  };

  return (
    <DemoFrame
      title="Try it: change an order"
      startOpen={startOpen}
      action={
        <button
          type="button"
          role="switch"
          aria-checked={isLive}
          onClick={toggleLive}
          className="group flex min-h-11 items-center gap-3 rounded-control font-bold"
        >
          Live updates
          <span className="flex h-7 w-12 items-center rounded-full border border-line-strong p-1 transition-colors group-aria-checked:border-primary">
            <span className="h-full w-5 rounded-full bg-subtle transition group-aria-checked:translate-x-[1.1rem] group-aria-checked:bg-primary" />
          </span>
        </button>
      }
      message={message}
    >
      <div className="grid gap-3 @lg:grid-cols-[1.25fr_1.75rem_1fr] @lg:gap-2">
        <div>
          <p className="mb-2 text-sm text-subtle">Warehouse screen</p>
          <ul className="grid gap-2">
            {warehouse.map(({ id, item, stage }) => (
              <li
                key={id}
                className="flex min-h-15 items-center justify-between gap-3 rounded-control border border-line bg-background/40 py-1.5 pr-1.5 pl-4"
              >
                <span className="min-w-0 leading-tight">
                  <span className="block font-bold">{item}</span>
                  <span className="text-sm text-subtle">
                    {id}, {stages[stage].name.toLowerCase()}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => advance(id)}
                  className="min-h-11 shrink-0 rounded-control bg-accent/20 px-3 text-sm font-bold text-soft transition-colors hover:bg-primary hover:text-ink"
                >
                  {stages[stage].next}
                  <span className="sr-only">: {item}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <span aria-hidden="true" className={`wire ${isLive ? "" : "opacity-30"}`}>
          {updates > 0 && <span key={updates} className="light" />}
        </span>

        <div className="flex flex-col">
          <p className="mb-2 text-sm text-subtle">Office screen</p>
          <dl
            className={`grid flex-1 content-center gap-4 rounded-card bg-background/70 p-4 transition-opacity ${
              waiting > 0 ? "opacity-70" : ""
            }`}
          >
            {stages.map(({ name }, index) => {
              const count = office.filter(({ stage }) => stage === index).length;
              return (
                <div key={name} className="relative flex justify-between pb-3 leading-tight">
                  <dt>{name}</dt>
                  <dd className="type-title text-primary">
                    {count}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-1.5 overflow-hidden rounded-full bg-line"
                    >
                      <span
                        className="block h-full origin-left bg-primary transition-transform duration-500 ease-screen"
                        style={{ transform: `scaleX(${count / office.length})` }}
                      />
                    </span>
                  </dd>
                </div>
              );
            })}
          </dl>
          {!isLive && (
            <button
              type="button"
              onClick={catchUp}
              className="mt-2 min-h-11 rounded-control border border-line-strong px-3 text-sm font-bold transition-colors hover:border-primary hover:text-primary"
            >
              Refresh ({waiting} waiting)
            </button>
          )}
        </div>
      </div>
    </DemoFrame>
  );
};

export default LiveOrders;
