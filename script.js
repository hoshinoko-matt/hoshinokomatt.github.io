body {
  background-color: #1a1b1e;
  color: #f5ebd6;
  font-family: 'Poppins', 'Noto Sans JP', sans-serif;
  text-align: center;
  padding: 20px;
  margin: 0;
  overflow-x: hidden;
}

/* Starfield Canvas Behind Content */
#starfield {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
  pointer-events: none;
}

.banner {
  width: 100%;
  max-width: 850px;
  height: auto;
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
  margin-bottom: 24px;
}

h1, h2 {
  font-family: 'Jost', 'Noto Sans JP', sans-serif;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 3px;
}

h1 {
  color: #8ce022;
  font-size: 2.4rem;
  margin-bottom: 10px;
}

h2 {
  color: #e8989a;
  font-size: 1.5rem;
  margin-top: 0;
  margin-bottom: 16px;
}

p {
  font-size: 1.05rem;
  line-height: 1.6;
  max-width: 650px;
  margin: 0 auto 16px auto;
}

/* Profile Card */
.profile-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 28px;
  max-width: 850px;
  margin: 30px auto;
  padding: 28px 32px;
  background-color: rgba(36, 38, 43, 0.92);
  border: 2px solid #32353c;
  border-radius: 16px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
  text-align: left;
}

.profile-info {
  flex: 1.3;
}

.profile-info p {
  margin: 0 0 18px 0;
}

.profile-art {
  flex: 0.7;
  text-align: center;
}

.profile-art img {
  width: 100%;
  max-width: 230px;
  height: auto;
  cursor: pointer;
  transition: transform 0.35s ease, filter 0.35s ease;
  filter: drop-shadow(0 6px 12px rgba(0, 0, 0, 0.5));
}

.profile-art img:hover {
  transform: translateY(-6px);
  filter: drop-shadow(0 10px 18px rgba(140, 224, 34, 0.35));
}

.profile-art img.zoomed {
  transform: scale(1.25);
}

/* Interactive Button */
.tab-btn {
  background-color: transparent;
  color: #8ce022;
  border: 2px solid #8ce022;
  padding: 8px 16px;
  border-radius: 8px;
  font-family: 'Poppins', sans-serif;
  font-weight: 600;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.25s ease;
}

.tab-btn:hover {
  background-color: #8ce022;
  color: #1a1b1e;
}

/* Smooth Fade-In Animation */
.reveal {
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.8s ease, transform 0.8s ease;
}

.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}

@media (max-width: 700px) {
  .profile-card {
    flex-direction: column;
    text-align: center;
    padding: 24px;
  }
}
