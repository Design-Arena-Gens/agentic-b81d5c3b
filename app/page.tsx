import { BeachScene } from "@/components/BeachScene";

export default function Home() {
  return (
    <main>
      <section>
        <p className="accent">High-energy beach volleyball illustration</p>
        <h1>Power, precision, and the golden rush of a perfect spike.</h1>
        <p>
          The composition captures a teenage athlete at peak elevation, twisting through the
          air with impeccable form. The low camera angle accentuates her vertical leap while the
          sunlit ocean and lifted sand dramatize the intensity of the play. Every limb is placed to
          emphasize the athleticism and fluidity of a decisive spike.
        </p>
        <div className="info-card" aria-label="Scene highlights">
          <strong>Scene Notes</strong>
          <ul>
            <li>Low-angle perspective enhances scale and highlights the player&apos;s reach.</li>
            <li>Warm beach palette contrasts with vivid ocean blues for a vibrant setting.</li>
            <li>Ball motion blur and sand spray reinforce the speed and energy of impact.</li>
          </ul>
        </div>
      </section>
      <BeachScene />
    </main>
  );
}
