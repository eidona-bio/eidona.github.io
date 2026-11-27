---
layout: default
title: Home
---

<script src="{{ '/assets/js/carousel.js' | relative_url }}"></script>
<script src="{{ '/assets/js/whatwedo.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/sextant-launch.js' | relative_url }}"></script>
<div class="hero-actions">
  <a class="hero-action primary" href="mailto:contact@eidona.bio">
    Talk to us about a program →
  </a>

  <a class="hero-action secondary" href="https://eidonabio.substack.com/">
    Join the discussion →
  </a>
</div>

<aside id="sextant-launch" class="launch-banner" aria-labelledby="sextant-launch-title">
  <details class="launch-details" open>
    <summary class="launch-summary">
      <span class="launch-heading">
        <span id="sextant-launch-title" class="launch-title">Sextant is launching soon.</span>
        <span class="launch-subtitle">Be among the first to know.</span>
      </span>
      <span class="launch-toggle" aria-hidden="true"></span>
    </summary>
    <div class="launch-content">
      <p class="launch-description">
        <a href="https://sextant.eidona.bio">Sextant</a> brings experimental data, model-based predictions and scientific analysis together in one scientific evidence workspace.
      </p>
      {% if site.sextant_launch_form_action and site.sextant_launch_form_action != '' %}
      <form class="launch-form" action="{{ site.sextant_launch_form_action | escape }}" method="post">
        <div class="launch-form-row">
          <label class="launch-visually-hidden" for="sextant-launch-email">Email address</label>
          <input id="sextant-launch-email" name="email" type="email" maxlength="254" placeholder="Your email address" autocomplete="email" required>
          <button class="hero-action primary" type="submit">Notify me →</button>
        </div>
        <input type="hidden" name="notice" value="sextant-launch-v1">
        <div hidden style="display:none" aria-hidden="true">
          <label for="sextant-launch-website">Leave this field empty</label>
          <input id="sextant-launch-website" name="website" type="text" tabindex="-1" autocomplete="off">
        </div>
        <p class="launch-consent">
          By signing up, you agree to receive an email about the Sextant launch.
          <a href="{{ '/privacy/' | relative_url }}">Privacy notice</a>.
        </p>
      </form>
      <p id="sextant-launch-status" role="status" aria-live="polite" hidden></p>
      {% else %}
      <a class="hero-action primary launch-fallback" href="mailto:contact@eidona.bio?subject=Sextant%20launch%20notification&amp;body=Please%20notify%20me%20when%20Sextant%20launches.">Notify me →</a>
      <p class="launch-consent">By signing up, you agree to receive an email about the Sextant launch. <a href="{{ '/privacy/' | relative_url }}">Privacy notice</a>.</p>
      {% endif %}
    </div>
  </details>
</aside>

<section id="approach" class="section approach">

  <h2>A multimodal model of biological response</h2>

  <div class="carousel" data-carousel>
    <button class="carousel-btn prev" aria-label="Previous slide">‹</button>
    <div class="carousel-track">
      <div class="carousel-slide">
        <img src="{{ '/assets/images/carousel-slide-1.svg' | relative_url }}" alt="">
      </div>
      <div class="carousel-slide">
        <img src="{{ '/assets/images/carousel-slide-2.svg' | relative_url }}" alt="">
      </div>
      <div class="carousel-slide">
        <img src="{{ '/assets/images/carousel-slide-3.svg' | relative_url }}" alt="">
      </div>
      <div class="carousel-slide">
        <img src="{{ '/assets/images/carousel-slide-4.svg' | relative_url }}" alt="">
      </div>
      <div class="carousel-slide">
        <img src="{{ '/assets/images/carousel-slide-5.svg' | relative_url }}" alt="">
      </div>
    </div>
    <div class="carousel-dots"></div>
    <button class="carousel-btn next" type="button">›</button>
  </div>

</section>

<section class="section whatwedo">

  <h2>What we do</h2>

  <div class="whatwedo-grid">
  <details>
    <summary>
      Explore the evidence behind biological responses
    </summary>

    <p>Sextant brings public perturbational datasets into a single scientific evidence workspace. Explore how compounds and genetic interventions affect biological systems, compare experimental contexts, and trace individual results back to their source datasets.
    </p>

  </details>
  <details>
    <summary>
      Predict responses across assays and biological systems
    </summary>
    <p>Two compounds can look similar in one experiment and behave very differently elsewhere. Unrun, our multimodal model, uses observed responses to predict how a perturbation may behave in other supported assays and biological contexts, including changes in cell line, dose or exposure time.
    </p>
  </details>
  <details>
    <summary>
      Understand where uncertainty remains
    </summary>
    <p>
      Not every missing experiment is equally informative. Sextant distinguishes measured observations from model-generated predictions, retains the evidence behind each prediction, and provides uncertainty intervals where available. Use this information to identify gaps in the evidence and prioritize questions for experimental follow-up.
    </p>
  </details>
  <details>
    <summary>
      Analyze evidence and test biological hypotheses
    </summary>
    <p>
      A result in one assay or biological system may or may not hold in another. Build analyses combining data queries, interactive figures and scientific interpretation to investigate these differences. Connect Sextant to compatible scientific AI workflows through MCP while keeping the underlying evidence traceable.
    </p>
  </details>
  <details>
    <summary>
      Extend the model to your own experimental data
    </summary>
    <p>Bring prepared proprietary datasets into an account-scoped environment. Where the data are suitable, train private adapters to extend Unrun to your own assays and make predictions within supported private experimental contexts. Private datasets and predictions remain separate from the public evidence catalog.
    </p>
  </details>

  </div>
  <br/>
<p><strong>Start with one perturbation, one biological question, or one dataset.</strong><br/>
Explore public evidence without uploading your own data, or talk to us about extending Sextant to a specific preclinical program.
</p>

  <p>
    We share the scientific questions, results and open problems shaping Sextant and Unrun as we build.
    <br/>
    <a href="https://eidonabio.substack.com/">Join the discussion →</a>
  </p>

</section>

<section id="founders" class="section founders">

  <h2>Founders</h2>

  <div class="founders-grid">

    <div class="founder">
      <img  alt="Etienne Dumoulin" class="profile-img"
            src="{{ '/assets/images/etienne-dumoulin-profile.jpg' | relative_url }}">
      <h3>Etienne Dumoulin</h3>
      <p>
        Machine learning and computational drug discovery
      </p>
      <p>
        <a href="https://biounfold.ai/"
          target="_blank"
          rel="noopener noreferrer">
          BioUnfold
        </a>
        ·
        <a href="https://www.linkedin.com/in/%C3%A9tienne-dumoulin-624a9624/"
          target="_blank"
          rel="noopener noreferrer">
          LinkedIn
        </a>
      </p>
    </div>

    <div class="founder">
      <img alt="Erik Martin" class="profile-img"
           src="{{ '/assets/images/erik-martin-profile.jpg' | relative_url }}">
      <h3>Erik Martin</h3>
      <p>
        Chemoproteomics and mechanism biology
      </p>
      <p>
        <a href="https://tinyurl.com/erikmartin-google-scholar"
          target="_blank"
          rel="noopener noreferrer">
          Google Scholar
        </a>
        ·
        <a href="https://www.linkedin.com/in/erik-martin-5bb49234/"
          target="_blank"
          rel="noopener noreferrer">
          LinkedIn
        </a>
      </p>
    </div>

  </div>

</section>

<section id="contact" class="section contact">

  <h2>Contact</h2>

  <p>
    <a href="mailto:contact@eidona.bio">
      contact@eidona.bio
    </a>
  </p>

</section>
