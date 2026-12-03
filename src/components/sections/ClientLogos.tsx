import Image from "next/image";
import styles from "./ClientLogos.module.css";

const clients = [
  { name: "Chick-fil-A", image: "/imgs/ourwork_1.png" },
  { name: "Dollar General", image: "/imgs/ourwork_2.png" },
  { name: "NYC Health", image: "/imgs/ourwork_3.png" },
  { name: "CDC", image: "/imgs/ourwork_4.png" },
  { name: "GSA", image: "/imgs/ourwork_5.png" },
  { name: "DRC INSIGHT", image: "/imgs/ourwork_6.png" },
  { name: "PubliQ Software", image: "/imgs/ourwork_7.png" },
];

export default function ClientLogos() {
  return (
    <section className={styles.section} aria-labelledby="client-logos-heading">
      <h2 id="client-logos-heading" className="font-aloevera">
        Clients We&apos;ve Worked With
      </h2>
      <ul className={styles.logos} role="list">
        {clients.map(({ name, image }) => (
          <li className={styles.card} key={name}>
            <div className={styles.logo}>
              <Image src={image} alt={name} fill sizes="120px" />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
