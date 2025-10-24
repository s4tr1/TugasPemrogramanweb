<?php
// contact.php
// Simple form handler that saves messages to messages.txt (append).
$success = null;
$error = null;

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Basic sanitization
    $name = trim(filter_input(INPUT_POST, 'name', FILTER_SANITIZE_FULL_SPECIAL_CHARS));
    $email = trim(filter_input(INPUT_POST, 'email', FILTER_VALIDATE_EMAIL));
    $message = trim(filter_input(INPUT_POST, 'message', FILTER_SANITIZE_FULL_SPECIAL_CHARS));

    if (!$name || !$email || !$message) {
        $error = "All fields are required and email must be valid.";
    } else {
        $entry = sprintf("[%s] %s | %s | %s%s", date('Y-m-d H:i:s'), $name, $email, $message, PHP_EOL);
        $file = __DIR__ . '/messages.txt';
        if (file_put_contents($file, $entry, FILE_APPEND | LOCK_EX) !== false) {
            $success = "Thanks, $name — your message has been received. We'll contact you at $email.";
            // Optionally: send mail (commented out)
            // mail($emailTo, "New contact from Startech.co", $message, "From: $email");
        } else {
            $error = "Unable to save your message right now. Please try again later.";
        }
    }
}
?>
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Contact — Startech.co</title>
  <link rel="stylesheet" href="css/style.css" />
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&family=Roboto:wght@300;400&display=swap" rel="stylesheet">
</head>
<body>
  <header class="site-header">
    <div class="container header-inner">
      <div class="logo">STARTECH.CO</div>
      <nav class="nav">
        <a href="index.html">Home</a>
        <a href="services.html">Services</a>
        <a href="index.html#about">About</a>
        <a href="contact.php" class="active">Contact</a>
      </nav>
      <button class="btn btn-primary nav-cta" onclick="location.href='contact.php'">Get Started</button>
      <button class="nav-toggle" aria-label="Toggle navigation" onclick="toggleNav()">☰</button>
    </div>
  </header>

  <main>
    <section class="hero hero-small">
      <div class="container">
        <h1 class="hero-title">Contact Us</h1>
        <p class="hero-sub">Start your project — tell us about your goals and we’ll respond promptly.</p>
      </div>
    </section>

    <section class="section contact-form-section">
      <div class="container contact-form-grid">
        <div class="contact-left">
          <?php if ($success): ?>
            <div class="alert success"><?=htmlspecialchars($success)?></div>
          <?php elseif ($error): ?>
            <div class="alert error"><?=htmlspecialchars($error)?></div>
          <?php endif; ?>

          <form id="contactForm" method="post" action="contact.php" novalidate>
            <label>
              <span>Name</span>
              <input type="text" name="name" id="name" required />
            </label>
            <label>
              <span>Email</span>
              <input type="email" name="email" id="email" required />
            </label>
            <label>
              <span>Message</span>
              <textarea name="message" id="message" rows="6" required></textarea>
            </label>
            <div class="form-actions">
              <button class="btn btn-primary" type="submit">Send Message</button>
              <button class="btn btn-ghost" type="reset">Reset</button>
            </div>
          </form>
        </div>

        <aside class="contact-right">
          <div class="card subtle-card">
            <h4>Office</h4>
            <p>Malang, Indonesia</p>
            <p>Email: hello@startech.co</p>
            <p>Phone: +62 21 555 0123</p>
          </div>
        </aside>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <div>© <strong>Startech.co</strong> — All rights reserved</div>
      <div class="footer-links">
        <a href="#">Privacy</a>
        <a href="#">Terms</a>
      </div>
    </div>
  </footer>

  <script src="js/script.js"></script>
</body>
</html>
