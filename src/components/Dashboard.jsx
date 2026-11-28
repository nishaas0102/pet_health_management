function Dashboard() {
  return (
    <main className="dashboard">

      {/* ================= HERO ================= */}

      <section className="hero-card">

        <div className="hero-content">

          <div className="hero-badge">
            ✦ PETHEALTH AI
          </div>

          <p className="hero-small">
            Good morning, Pet Parent 👋
          </p>

          <h1>
            Take better care
            <br />
            of your <span>best friends.</span>
          </h1>

          <p className="hero-description">
            Manage your pets' health, medicines, vaccinations,
            appointments and daily care — all in one place.
          </p>

          <div className="hero-buttons">

            <button className="primary-btn">
              + Add New Pet
            </button>

            <button className="secondary-btn">
              View Health Records
            </button>

          </div>

        </div>

        <div className="hero-image-wrapper">

          <img
            src="https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=900&q=85"
            alt="Happy dog"
            className="hero-image"
          />

          <div className="floating-card vaccine-card">
            <span>💉</span>
            <div>
              <strong>Vaccination</strong>
              <small>Tomorrow · Bruno</small>
            </div>
          </div>

          <div className="floating-card health-card">
            <span>💚</span>
            <div>
              <strong>All Healthy</strong>
              <small>2 pets checked</small>
            </div>
          </div>

        </div>

      </section>


      {/* ================= STATISTICS ================= */}

      <section className="stats-grid">

        <div className="stat-card green-card">
          <div className="stat-top">
            <div className="stat-icon">🐾</div>
            <span className="stat-arrow">↗</span>
          </div>

          <p>Total Pets</p>
          <h2>3</h2>
          <small>+1 this month</small>
        </div>


        <div className="stat-card purple-card">
          <div className="stat-top">
            <div className="stat-icon">💉</div>
            <span className="stat-arrow">↗</span>
          </div>

          <p>Vaccinations</p>
          <h2>8</h2>
          <small>All up to date</small>
        </div>


        <div className="stat-card pink-card">
          <div className="stat-top">
            <div className="stat-icon">🩺</div>
            <span className="stat-arrow">↗</span>
          </div>

          <p>Vet Visits</p>
          <h2>4</h2>
          <small>2 this year</small>
        </div>


        <div className="stat-card orange-card">
          <div className="stat-top">
            <div className="stat-icon">🔔</div>
            <span className="stat-arrow">↗</span>
          </div>

          <p>Reminders</p>
          <h2>5</h2>
          <small>2 due soon</small>
        </div>

      </section>


      {/* ================= PETS HEADER ================= */}

      <div className="section-title">

        <div>
          <span className="section-label">YOUR FAMILY</span>
          <h2>My Pets 🐾</h2>
        </div>

        <button className="text-button">
          View all →
        </button>

      </div>


      {/* ================= PET CARDS ================= */}

      <section className="pet-grid">


        {/* BRUNO */}

        <div className="pet-card">

          <div className="pet-photo">

            <img
              src="https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=600&q=85"
              alt="Bruno"
            />

            <span className="health-badge">
              ● Healthy
            </span>

          </div>

          <div className="pet-content">

            <div className="pet-name-row">
              <div>
                <h3>Bruno</h3>
                <p>Golden Retriever</p>
              </div>

              <span className="pet-emoji">🐶</span>
            </div>

            <div className="pet-info">

              <div>
                <span>AGE</span>
                <strong>3 years</strong>
              </div>

              <div>
                <span>GENDER</span>
                <strong>Male</strong>
              </div>

              <div>
                <span>WEIGHT</span>
                <strong>28 kg</strong>
              </div>

            </div>

            <div className="checkup-row">
              <span>🩺 Next checkup</span>
              <strong>Dec 12</strong>
            </div>

            <button className="pet-profile-btn">
              View Bruno's Profile →
            </button>

          </div>

        </div>


        {/* LUNA */}

        <div className="pet-card">

          <div className="pet-photo">

            <img
              src="https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=600&q=85"
              alt="Luna"
            />

            <span className="health-badge purple-health">
              ● Healthy
            </span>

          </div>

          <div className="pet-content">

            <div className="pet-name-row">

              <div>
                <h3>Luna</h3>
                <p>Persian Cat</p>
              </div>

              <span className="pet-emoji">🐱</span>

            </div>

            <div className="pet-info">

              <div>
                <span>AGE</span>
                <strong>2 years</strong>
              </div>

              <div>
                <span>GENDER</span>
                <strong>Female</strong>
              </div>

              <div>
                <span>WEIGHT</span>
                <strong>4.5 kg</strong>
              </div>

            </div>

            <div className="checkup-row purple-checkup">
              <span>🩺 Next checkup</span>
              <strong>Dec 18</strong>
            </div>

            <button className="pet-profile-btn">
              View Luna's Profile →
            </button>

          </div>

        </div>


        {/* COCO */}

        <div className="pet-card">

          <div className="pet-photo">

            <img
              src="https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=600&q=85"
              alt="Coco"
            />

            <span className="health-badge warning-health">
              ● Checkup Due
            </span>

          </div>

          <div className="pet-content">

            <div className="pet-name-row">

              <div>
                <h3>Coco</h3>
                <p>Mini Lop Rabbit</p>
              </div>

              <span className="pet-emoji">🐰</span>

            </div>

            <div className="pet-info">

              <div>
                <span>AGE</span>
                <strong>1 year</strong>
              </div>

              <div>
                <span>GENDER</span>
                <strong>Female</strong>
              </div>

              <div>
                <span>WEIGHT</span>
                <strong>1.8 kg</strong>
              </div>

            </div>

            <div className="checkup-row orange-checkup">
              <span>⚠ Checkup needed</span>
              <strong>Dec 5</strong>
            </div>

            <button className="pet-profile-btn">
              View Coco's Profile →
            </button>

          </div>

        </div>

      </section>


      {/* ================= BOTTOM AREA ================= */}

      <section className="bottom-grid">


        {/* REMINDERS */}

        <div className="reminders-panel">

          <div className="panel-header">

            <div>
              <span className="section-label">
                STAY ON TRACK
              </span>

              <h2>Upcoming Reminders</h2>
            </div>

            <button className="text-button">
              See all →
            </button>

          </div>


          <div className="reminder-grid">


            <div className="reminder-card green-reminder">

              <div className="reminder-icon">
                💉
              </div>

              <div>
                <h3>Bruno's Vaccination</h3>
                <p>Annual vaccination</p>
              </div>

              <span>Tomorrow</span>

            </div>


            <div className="reminder-card purple-reminder">

              <div className="reminder-icon">
                🩺
              </div>

              <div>
                <h3>Luna's Vet Checkup</h3>
                <p>Regular health check</p>
              </div>

              <span>Dec 2</span>

            </div>


            <div className="reminder-card orange-reminder">

              <div className="reminder-icon">
                💊
              </div>

              <div>
                <h3>Coco's Medicine</h3>
                <p>Medicine refill</p>
              </div>

              <span>Dec 5</span>

            </div>

          </div>

        </div>


        {/* HEALTH SCORE */}

        <div className="health-score">

          <div className="score-glow"></div>

          <span className="section-label">
            PETHEALTH SCORE
          </span>

          <h2>92%</h2>

          <p>
            Your pets are doing great!
          </p>

          <div className="score-bar">
            <div></div>
          </div>

          <small>
            Excellent overall health
          </small>

          <div className="mini-pets">
            🐶 🐱 🐰
          </div>

        </div>

      </section>

    </main>
  );
}

export default Dashboard;