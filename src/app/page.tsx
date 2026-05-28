import styles from "./page.module.css";

export default function HomePage() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <header className={styles.header}>
          <div className={styles.avatarContainer}>
            <img
              className={styles.avatarImg}
              src="/assets/usagi.png"
              alt="Chiikawa Usagi icon"
            />
          </div>
          <h1 className={styles.name}>LI JIAYU, Kalia</h1>
          <div className={styles.quickContact}>
            <span>
              <strong>Phone:</strong>{" "}
              <a href="tel:+85291234567" className={styles.quickLink}>
                9123 4567
              </a>
            </span>
            <span>|</span>
            <span>
              <strong>Email:</strong>{" "}
              <a href="mailto:kalia@example.com" className={styles.quickLink}>
                kalia@example.com
              </a>
            </span>
          </div>
        </header>

        <section className={styles.section} id="education">
          <h2 className={styles.sectionTitle}>EDUCATION 學歷</h2>

          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={styles.cardTitle}>
                Bachelor of Business Administration with Honours in Business
                Management
              </div>
              <div className={styles.cardDate}>2021</div>
            </div>
            <div className={styles.cardInstitution}>
              Hong Kong Metropolitan University
            </div>
          </div>

          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={styles.cardTitle}>
                Postgraduate Certificates / Modules
              </div>
              <div className={styles.cardDate}>2025</div>
            </div>
            <div className={styles.cardInstitution}>
              The University of Hong Kong School of Professional and Continuing
              Education (HKU SPACE)
            </div>
            <div className={styles.cardContent}>
              <ul>
                <li>
                  Certificate for Module (Financial Technology and Artificial
                  Intelligence)
                </li>
                <li>
                  Certificate for Module (Big Data and Artificial Intelligence
                  Marketing)
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section className={styles.section} id="projects">
          <h2 className={styles.sectionTitle}>AI PROJECT 人工智能項目</h2>

          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={styles.cardTitle}>
                「創科之旅 網安無慮」人工智能生成四格漫畫比賽
              </div>
              <div className={styles.cardDate}>2026</div>
            </div>
            <div className={styles.cardInstitution}>共建安全網絡 2026</div>
            <p className={styles.paragraph}>
              運用先進的人工智能生成工具進行圖像創作，以創新的四格漫畫形式向公眾傳達網絡安全訊息，將科技與創意完美結合。
            </p>
          </div>
        </section>

        <section className={styles.section} id="awards">
          <h2 className={styles.sectionTitle}>AWARDS 榮譽與獎項</h2>
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={styles.cardTitle}>Hackathon - Design Thinking</div>
              <div className={styles.cardDate}>2020 · First-Runner Up</div>
            </div>
            <p className={styles.paragraph}>
              於黑客馬拉松競賽中展現出色的設計思維（Design
              Thinking）能力，從使用者需求出發創新解難，最終榮獲亞軍。
            </p>
          </div>
        </section>

        <section className={styles.section} id="skills-languages">
          <div className={styles.gridContainer}>
            <div className={styles.infoBlock}>
              <h3 className={styles.blockTitle}>SKILLS 專業技能</h3>
              <div className={styles.tagContainer}>
                <div className={styles.tag}>Python</div>
                <div className={styles.tag}>JavaScript</div>
                <div className={styles.tag}>HTML</div>
                <div className={styles.tag}>GitHub</div>
                <div className={styles.tag}>AI Tools</div>
                <div className={styles.tag}>Design Tools</div>
              </div>
            </div>

            <div className={styles.infoBlock}>
              <h3 className={styles.blockTitle}>LANGUAGES 語言能力</h3>
              <div className={styles.tagContainer}>
                <div className={styles.tag}>Cantonese (廣東話)</div>
                <div className={styles.tag}>English (英語)</div>
                <div className={styles.tag}>Mandarin (普通話)</div>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.section} id="contact">
          <h2 className={styles.sectionTitle}>CONTACT 與我聯絡</h2>
          <div className={styles.socialLinks}>
            {["FACEBOOK", "INSTAGRAM", "WECHAT", "WHATSAPP", "LINKEDIN"].map(
              (item) => (
                <a
                  key={item}
                  href="#"
                  className={styles.socialItem}
                  aria-label={item.toLowerCase()}
                >
                  <span className={styles.socialText}>{item}</span>
                </a>
              ),
            )}
          </div>
          <div className={styles.copyright}>
            &copy; 2026 LI JIAYU, Kalia. All Rights Reserved.
          </div>
        </section>
      </div>
    </div>
  );
}
