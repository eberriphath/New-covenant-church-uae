
import { Link } from "react-router-dom";
import "./Ministries.css";

const ministries = [
  {
    title: "Worship",
    description:
      "Join us in worship and praise as we come together to honour God and grow in faith.",
  },
  {
    title: "Youth Ministry",
    description:
      "A place for young people to grow spiritually, build friendships, and discover their purpose.",
  },
  {
    title: "Children's Ministry",
    description:
      "Helping children learn about God's love and develop a strong foundation of faith.",
  },
  {
    title: "Community Outreach",
    description:
      "Serving others, supporting our communities, and sharing the message of the Gospel.",
  },
];

const leaders = [
  {
    id: "loyce",
    name: "Pastor Loyce M. Wanjiru",
    image: "/images/leaders/loyce-wanjiru.jpeg",
    role: "Pastoral Department · Church Treasurer",
    description:
      "Serving in the Pastoral Department and helping oversee the church's day-to-day financial responsibilities.",
  },
  {
    id: "mercy",
    name: "Sister Mercy Ayuma Nyalisi",
    image: "/images/leaders/mercy-ayuma.jpeg",
    role: "Pastoral Department · Programmes Coordinator · Bible Study Leader",
    description:
      "Serving through programme coordination and Bible study, encouraging spiritual growth and service.",
  },
  {
    id: "elizabeth",
    name: "Elizabeth Awour",
    image: "/images/leaders/elizabeth-awuor.jpeg",
    role: "Covenant Women President",
    description:
      "Leading Covenant Women through weekly fellowship, Bible teaching and encouragement to serve.",
  },
  {
    id: "abigail",
    name: "Pastor Mrs Abigail Mugabi",
    image: "/images/leaders/abigail-mugabi.jpeg",
    role: "Praise & Worship Leader",
    description:
      "Leading the praise and worship team through prayer, unity and worship.",
  },
];

const testimonies = [
  {
    id: "loyce",
    name: "Pastor Loyce M. Wanjiru",
    image: "/images/leaders/loyce-wanjiru.jpeg",
    role: "Pastoral Department · Church Treasurer",
    heading: "Growing to know God personally",
    sections: [
      {
        title: "Serving God with gratitude",
        paragraphs: [
          "Pastor Loyce serves in the Pastoral Department of New Covenant Church UAE and also carries the responsibility of church treasurer.",
          "She is grateful to God for His faithfulness and for enabling her to serve in such a delicate office. Through the department, the church has been able to address many of the financial matters involved in its day-to-day operations.",
        ],
      },
      {
        title: "My Testimony",
        paragraphs: [
          "I thank God because since joining New Covenant Church in 2015, I have grown spiritually.",
          "I came to Dubai when I was still very young in my spiritual journey. Today, I can confidently thank God because I have come to know Him in a much more personal way.",
          "I am grateful to Reverend Aggrey Agilah for guiding me and helping me become the person I am today.",
          "Throughout my journey in life, I have met many men of God whom I deeply respect, but Reverend Aggrey Agilah is one in a million. He is not only a pastor to us but also a loving father.",
          "I thank God for bringing me to New Covenant Church UAE.",
        ],
      },
    ],
    signature: "Loyce M. Wanjiru",
  },
  {
    id: "mercy",
    name: "Sister Mercy Ayuma Nyalisi",
    image: "/images/leaders/mercy-ayuma.jpeg",
    role: "Programmes Coordinator · Bible Study Leader",
    heading: "A testimony of grace",
    sections: [
      {
        title: "Deep Gratitude",
        paragraphs: [
          "Praise God for this great family!",
          "I am the person I am today because of this lovely family!",
        ],
      },
      {
        title: "Spiritual Growth",
        paragraphs: [
          "I have been trained from being a church member to becoming a worshipper and a servant of the Lord Jesus Christ.",
          "I am confident that God is not yet done with me. He is still working on me to become a trusted vessel in His house.",
        ],
      },
      {
        title: "Blessings",
        paragraphs: [
          "My prayer is for continued divine blessings upon this great family and upon Rev. Aggrey Agilah.",
          "Amen!",
        ],
      },
    ],
    signature: "Mercy Ayuma",
  },
  {
    id: "elizabeth",
    name: "Elizabeth Awour",
    image: "/images/leaders/elizabeth-awuor.jpeg",
    role: "Covenant Women President",
    heading: "From a free lunch to a life of service",
    sections: [
      {
        title: "My Journey",
        paragraphs: [
          "I joined New Covenant Church UAE several years ago. Since then, I have experienced the goodness of God in my life, and the Word of God taught at this church has tremendously changed me for the better.",
          "Interestingly, my first visit to the church was because of the free lunch that was provided to everyone after the church service!",
          "It was exciting to hear about it, and other sisters and I thought that by having lunch at church, we would be able to save our lunch money. Little did I know that this was how the Lord was calling me into His service.",
          "This is indeed one of the greatest testimonies of what God has done in my life: I came for lunch, but along the way, I found salvation. Glory to God!",
        ],
      },
      {
        title: "Growing through the Word",
        paragraphs: [
          "At New Covenant Church UAE, we have a class called Know Your Bible (KYB). This class created an atmosphere for me to study the Bible verse by verse, equipping me with a deeper understanding of God's Word.",
          "In addition, we have Bible classes that are making a great impact on us as a church. We have witnessed tremendous individual growth, with more people stepping forward to serve in different departments.",
        ],
      },
      {
        title: "Serving and empowering women",
        paragraphs: [
          "When I first took up the responsibility of leading the women, it was not easy. However, I continued praying and seeking God's direction.",
          "By God's help, we now have vibrant weekly fellowships as Covenant Women. I have witnessed women grow in ways I could never have imagined.",
          "We have created an environment where every woman can express herself and step forward to teach other women the Word of God.",
          "We have also developed numerous teachings specifically designed to equip our women to face the different challenges that may come their way.",
          "Our goal is to bring out the potential in every woman while encouraging her to serve.",
        ],
      },
      {
        title: "My Prayer",
        paragraphs: [
          "My prayer is that the women will continue to be encouraged in the Lord.",
        ],
      },
    ],
    signature: "Elizabeth Awour",
  },
  {
    id: "abigail",
    name: "Pastor Mrs Abigail Mugabi",
    image: "/images/leaders/abigail-mugabi.jpeg",
    role: "Praise & Worship Leader",
    heading: "A journey of worship and faithfulness",
    sections: [
      {
        title: "My Testimony",
        paragraphs: [
          "Serving as the Praise and Worship Leader at New Covenant Church UAE has been a deeply spiritual and fulfilling journey.",
          "I am grateful for the great work God continues to do through our team. Through prayer, unity and worship, we have witnessed His faithfulness, grace and presence.",
          "All glory belongs to Him!",
        ],
      },
    ],
    signature: "Pastor Mrs Abigail Mugabi",
  },
  {
    id: "brenda",
    name: "Brenda Lugose",
    image: "/images/leaders/brenda-lugose.jpeg",
    role: "Baptism Teacher · Usher",
    heading: "My Testimony",
    sections: [
      {
        title: "My Journey",
        paragraphs: [
          "Praise God I'm Brenda Lugose. I joined NCC family back in 2016 January, and all i can say is Thank you Lord for this far. Joined as a girl full of fear and anxiety but God had plans for me to make me a better person. By God's grace working under Rev Agilla as Baptism teacher and as  Usher i look back and  i see the Lord's doing.",
        ],
      },
    ],
    signature: "Brenda Lugose",
  },
];

function Ministries() {
  return (
    <main className="ministries-page">
      {/* HERO */}
      <section className="ministries-hero">
        <div className="ministries-hero-content">
          <p className="eyebrow">GROWING TOGETHER IN CHRIST</p>
          <h1>Our Ministries</h1>
          <p>
            Discover the different ways we come together to worship, grow in
            faith, serve one another and share God's love.
          </p>
          <span className="ministries-hero-line"></span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="ministries-intro">
        <p className="eyebrow">LIFE IN OUR CHURCH</p>
        <h2>There Is a Place for Everyone</h2>
        <p>
          At New Covenant Church UAE, we believe that every person has a place
          to grow, serve and make a difference. Our ministries provide
          opportunities to build relationships, strengthen our faith and serve
          God together.
        </p>
      </section>

      {/* MINISTRY AREAS */}
      <section className="ministry-section">
        <div className="section-heading">
          <p className="eyebrow">GET INVOLVED</p>
          <h2>Our Ministry Areas</h2>
        </div>

        <div className="ministry-grid">
          {ministries.map((ministry) => (
            <article className="ministry-card" key={ministry.title}>
              <span className="ministry-card-line"></span>
              <h3>{ministry.title}</h3>
              <p>{ministry.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* LEADERS */}
      <section className="people-stories-section">
        <div className="section-heading">
          <p className="eyebrow">THE PEOPLE WHO SERVE</p>
          <h2>Meet Our Ministry Leaders</h2>
          <p>
            We are grateful for the people who faithfully serve and help build
            our church family.
          </p>
        </div>

        <div className="leaders-grid">
          {leaders.map((leader) => (
            <article className="leader-card" key={leader.id}>
              <div className="leader-photo">
                <img
                  src={leader.image}
                  alt={`Photo of ${leader.name}`}
                  loading="lazy"
                />
              </div>

              <div className="leader-info">
                <h3>{leader.name}</h3>
                <p className="leader-role">{leader.role}</p>
                <p className="leader-description">{leader.description}</p>

                <a href={`#testimony-${leader.id}`}>
                  Read testimony <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* TESTIMONIES */}
      <section className="testimonies-section" id="testimonies">
        <div className="section-heading">
          <p className="eyebrow">PERSONAL STORIES</p>
          <h2>Stories &amp; Testimonies</h2>
          <p>
            Every journey is a reminder of God's goodness. Here are some
            personal stories from members of our church family.
          </p>
        </div>

        <div className="testimonies-list">
          {testimonies.map((testimony) => (
            <article
              className="testimony-card"
              id={`testimony-${testimony.id}`}
              key={testimony.id}
            >
              <div className="testimony-person">
                <img
                  className="testimony-photo"
                  src={testimony.image}
                  alt={`Photo of ${testimony.name}`}
                  loading="lazy"
                />
                <p className="testimony-label">A CHURCH STORY</p>
                <h3>{testimony.name}</h3>
                <p className="testimony-role">{testimony.role}</p>
              </div>

              <div className="testimony-content">
                <h4>{testimony.heading}</h4>

                {testimony.sections.map((section) => (
                  <div className="testimony-section" key={section.title}>
                    <h5>{section.title}</h5>

                    {section.paragraphs.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                ))}

                <p className="testimony-signature">
                  {testimony.signature}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* INVITATION */}
      <section className="ministries-invitation">
        <p className="eyebrow">YOU ARE WELCOME HERE</p>
        <h2>Find Your Place in Our Church Family</h2>
        <p>
          Whether you are looking to grow in faith, serve others or simply
          connect with a church family, we would love to welcome you.
        </p>
        <Link to="/contacts">Get in Touch</Link>
      </section>
    </main>
  );
}

export default Ministries;
