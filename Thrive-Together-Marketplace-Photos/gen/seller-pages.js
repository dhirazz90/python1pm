// Seller portal page bodies (register, login, dashboard, public shop)
module.exports = ({ cats }) => {
  const fld = (id, label, extra='', err='', type='text', hint='') => `
        <div class="field"><label class="field__label" for="${id}">${label}${hint?` <span class="field__hint">${hint}</span>`:''}</label><input class="input" id="${id}" type="${type}" ${extra}><span class="field__error" role="alert" hidden>${err}</span></div>`;
  const chk = (id, label, on=false) => `<label class="check"><input type="checkbox" id="${id}"${on?' checked':''}> ${label}</label>`;
  const interests = cats.slice(1);

  const authBrand = (h, perks) => `
    <aside class="auth__brand" aria-label="Why sell here">
      <p class="auth__eyebrow">Thrive Together</p>
      <p class="auth__big">${h}</p>
      <ul class="auth__perks">${perks.map(p=>`<li>${p}</li>`).join('')}</ul>
      <div class="auth__stats"><div><strong>£0</strong><span>fees, ever</span></div><div><strong>2 min</strong><span>to set up</span></div><div><strong>100%</strong><span>local</span></div></div>
      <ol class="auth__steps"><li><strong>Post</strong> an item with photos in a couple of minutes.</li><li><strong>Chat</strong> with neighbours and accept offers.</li><li><strong>Meet</strong> in a public place and hand it over.</li></ol>
    </aside>`;
  const authSwitch = cur => `<nav class="auth-switch" aria-label="Seller account"><a href="seller-login.html"${cur==='login'?' aria-current="page"':''}>Sign in</a><a href="seller-register.html"${cur==='register'?' aria-current="page"':''}>Register</a></nav>`;

  const sellerRegister = `
  <main id="main">
    <div class="auth">
      ${authBrand('Sell, give and swap with your neighbours', ['Your own shop page with your own colours and logo','Add up to 4 photos per item','Offers, messages and quick replies in one inbox','Free to use, for people in the community'])}
      <section class="auth__panel" aria-labelledby="auth-title">
        ${authSwitch('register')}
        <p class="breadcrumb"><a href="marketplace.html">Marketplace</a> / Create a seller account</p>
        <h1 class="h1 auth__title" id="auth-title">Create your seller account</h1>
        <p class="auth__lead">It takes about two minutes. You can change everything later.</p>
        <form class="auth__form" id="reg-form" novalidate>
          <fieldset class="auth__group"><legend class="auth__legend"><span class="auth__num">1</span> About you</legend>
            <div class="form-grid-2">${fld('r-name','Your name','autocomplete="name" required','Please enter your name.')}${fld('r-shop','Shop name','maxlength="40" required','Please enter a shop name.')}</div>
            <div class="form-grid-2">${fld('r-email','Email address','autocomplete="email" inputmode="email" required','Enter a valid email address, like name@example.com.','email')}${fld('r-phone','Phone number','autocomplete="tel"','','tel','(optional)')}</div>
            ${fld('r-area','Pick-up area','placeholder="e.g. Near CV1" maxlength="40" required','Please add the area buyers collect from.')}
          </fieldset>
          <fieldset class="auth__group"><legend class="auth__legend"><span class="auth__num">2</span> Password</legend>
            <div class="form-grid-2">${fld('r-pw','Password','autocomplete="new-password" required','Use at least 8 characters with a letter and a number.','password')}${fld('r-pw2','Confirm password','autocomplete="new-password" required','The passwords do not match.','password')}</div>
            <div class="pw-meter" aria-live="polite"><div class="pw-meter__track"><div class="pw-meter__bar pw-meter__bar--none" id="pw-bar"></div></div><p class="sm" id="pw-text">Use 8+ characters with a letter and a number</p></div>
            <button class="btn-text" type="button" id="reg-show" aria-pressed="false">Show password</button>
          </fieldset>
          <fieldset class="auth__group"><legend class="auth__legend"><span class="auth__num">3</span> Make it yours</legend>
            <p class="sm" style="margin:0">Pick a colour for your shop page.</p>
            <div class="swatches" id="r-swatches" role="radiogroup" aria-label="Shop colour"></div>
            <p class="sm" style="margin:8px 0 0">What will you mostly sell? (optional)</p>
            <div class="chip-checks">${interests.map(c=>`<label class="chip-check"><input type="checkbox" name="interest" value="${c}"><span>${c}</span></label>`).join('')}</div>
          </fieldset>
          <div class="field"><label class="check check--top"><input type="checkbox" id="r-terms" required> <span>I agree to the community selling rules: honest descriptions, safe public meet-ups, no banned items.</span></label><span class="field__error" role="alert" hidden>Please agree to the selling rules to continue.</span></div>
          <p class="form-status" id="reg-status" role="alert" hidden></p>
          <button class="btn btn--lg auth__submit" type="submit">Create my seller account</button>
          <p class="auth__alt">Already registered? <a href="seller-login.html">Sign in</a></p>
          <p class="sm auth__note">Your seller account is saved in this browser, so sign in from the same device. Passwords are never stored in plain text.</p>
        </form>
      </section>
    </div>
  </main>`;

  const sellerLogin = `
  <main id="main">
    <div class="auth">
      ${authBrand('Welcome back to your shop', ['See new messages and offers','Update prices, photos and stock','Mark items as sold in one tap','Change how your shop looks any time'])}
      <section class="auth__panel" aria-labelledby="auth-title">
        ${authSwitch('login')}
        <p class="breadcrumb"><a href="marketplace.html">Marketplace</a> / Seller sign in</p>
        <h1 class="h1 auth__title" id="auth-title">Sign in to your shop</h1>
        <p class="auth__lead">Manage your listings and reply to buyers.</p>
        <form class="auth__form" id="login-form" novalidate>
          ${fld('l-email','Email address','autocomplete="email" inputmode="email" required','Enter the email you registered with.','email')}
          ${fld('l-pw','Password','autocomplete="current-password" required','Please enter your password.','password')}
          <button class="btn-text" type="button" id="login-show" aria-pressed="false">Show password</button>
          <p class="form-status form-status--error" id="login-status" role="alert" hidden></p>
          <button class="btn btn--lg auth__submit" type="submit">Sign in</button>
          <p class="auth__alt">New here? <a href="seller-register.html">Create a seller account</a></p>
        </form>
        <div class="auth__demo" id="reviewer-box" hidden><div><h2 class="h3">Reviewer access</h2><p class="sm" style="margin:0">Opens Helen's Home Finds, a fully stocked seller account with listings, offers and buyer messages.</p></div><button class="btn btn--yellow" type="button" id="demo-login">Open reviewer account</button></div>
      </section>
    </div>
  </main>`;

  const sellerDash = `
  <main id="main">
    <section class="seller-hero"><div class="container seller-top">
      <div><p class="breadcrumb"><a href="marketplace.html">Marketplace</a> / Seller centre</p>
      <h1 class="h1" id="d-hello">Seller centre</h1><p class="lead" id="d-sub"></p></div>
      <div class="btns"><button class="btn" type="button" id="add-listing">Add a listing</button><a class="btn btn--outline" id="view-shop" href="seller-shop.html">View my shop</a><button class="btn btn--outline" type="button" id="d-signout">Sign out</button></div>
    </div></section>
    <section class="section section--tight"><div class="container">
      <p class="visually-hidden" id="d-live" role="status" aria-live="polite"></p>
      <div class="seller-shell">
      <div class="seller-tabs" role="tablist" aria-label="Seller centre sections">
        <button class="seller-tab" role="tab" id="tab-0" aria-controls="panel-0" aria-selected="true" type="button">Overview</button>
        <button class="seller-tab" role="tab" id="tab-1" aria-controls="panel-1" aria-selected="false" type="button">Listings</button>
        <button class="seller-tab" role="tab" id="tab-2" aria-controls="panel-2" aria-selected="false" type="button">Messages <span class="market-badge" id="tab-badge" hidden></span></button>
        <button class="seller-tab" role="tab" id="tab-3" aria-controls="panel-3" aria-selected="false" type="button">My shop</button>
        <button class="seller-tab" role="tab" id="tab-4" aria-controls="panel-4" aria-selected="false" type="button">Settings</button>
      </div>
      <div class="seller-main">

      <div role="tabpanel" id="panel-0" aria-labelledby="tab-0" class="seller-panel">
        <div class="seller-stats">
          <div class="seller-stat"><span id="st-live">0</span><p>Live listings</p></div>
          <div class="seller-stat"><span id="st-views">0</span><p>Total views</p></div>
          <div class="seller-stat"><span id="st-unread">0</span><p>Unread messages</p></div>
          <div class="seller-stat"><span id="st-sold">0</span><p>Items sold</p></div>
          <div class="seller-stat"><span id="st-earned">£0</span><p>Earned from sales</p></div>
        </div>
        <div class="seller-two">
          <div class="seller-card"><h2 class="h3">Views, last 7 days</h2><div id="ov-chart" class="seller-chart"></div></div>
          <div class="seller-card"><h2 class="h3">To do</h2><ul class="seller-todo" id="ov-todo"></ul><p class="sm" id="ov-todo-empty" hidden>All caught up. Nice work!</p></div>
          <div class="seller-card"><h2 class="h3">Latest messages</h2><ul class="seller-mini-list" id="ov-msgs"></ul><p class="sm" id="ov-empty" hidden>No messages yet. When a buyer writes to you, it shows here.</p><button class="btn-text" type="button" data-goto="2">Open messages</button></div>
          <div class="seller-card"><h2 class="h3">Selling tips</h2><ul class="tick-list"><li>Add clear photos in daylight</li><li>Mention any marks or damage</li><li>Reply within a day to keep buyers keen</li><li>Meet in a public place and never send money first</li></ul></div>
        </div>
      </div>

      <div role="tabpanel" id="panel-1" aria-labelledby="tab-1" class="seller-panel" hidden>
        <div class="seller-bar"><h2 class="h2">Listings</h2><div class="btns" style="margin:0"><button class="btn btn--outline" type="button" id="l-export">Download as CSV</button><button class="btn" type="button" id="l-add2">Add a listing</button></div></div>
        <div class="seller-filters">
          <div class="field"><label class="field__label" for="l-q">Search</label><input class="input" id="l-q" type="search" placeholder="Search your listings"></div>
          <div class="field"><label class="field__label" for="l-status">Show</label><select class="select" id="l-status"><option value="all">All</option><option value="live">Live</option><option value="sold">Sold</option><option value="hidden">Hidden</option></select></div>
          <div class="field"><label class="field__label" for="l-sort">Sort by</label><select class="select" id="l-sort"><option value="new">Newest</option><option value="views">Most viewed</option><option value="low">Price, low to high</option><option value="high">Price, high to low</option></select></div>
        </div>
        <div class="seller-bulk"><label class="check"><input type="checkbox" id="sel-all"> Select all shown</label>
          <div class="seller-bulk__bar" id="bulk-bar" hidden role="group" aria-label="Actions for selected listings">
            <strong id="bulk-count">0 selected</strong>
            <button class="btn btn--sm btn--outline" type="button" id="bulk-sold">Mark sold</button><button class="btn btn--sm btn--outline" type="button" id="bulk-hide">Hide</button><button class="btn btn--sm btn--outline" type="button" id="bulk-show">Make live</button>
            <form class="seller-bulk__price" id="bulk-price-form" novalidate><select class="select" id="bulk-mode" aria-label="Price change type"><option value="set">Set price</option><option value="pct">Reduce by %</option></select><label class="visually-hidden" id="bulk-val-label" for="bulk-val">New price in pounds</label><input class="input" id="bulk-val" type="number" min="0" max="999" step="1" placeholder="0"><button class="btn btn--sm" type="submit">Apply</button><span class="seller-price__err" id="bulk-err" role="alert" hidden>Enter a valid amount</span></form>
            <button class="btn btn--sm btn--outline is-danger-btn" type="button" id="bulk-delete">Delete selected</button><button class="btn-text" type="button" id="bulk-clear">Clear</button>
          </div></div>
        <ul class="seller-listings" id="l-list"></ul>
        <p class="seller-empty" id="l-empty" hidden>You have no listings yet. Choose “Add a listing” to post your first item.</p>
        <p class="seller-empty" id="l-none" hidden>No listings match. Try a different search or filter.</p>
      </div>

      <div role="tabpanel" id="panel-2" aria-labelledby="tab-2" class="seller-panel" hidden>
        <div class="seller-bar"><h2 class="h2">Messages and offers</h2><button class="btn btn--outline" type="button" id="m-sim">Add test enquiry</button></div>
        <p class="seller-empty" id="m-empty" hidden>No messages yet. Buyers who message you from the marketplace appear here.</p>
        <div class="seller-msgs">
          <ul class="seller-convs" id="m-list" aria-label="Conversations"></ul>
          <section class="seller-card seller-thread" id="m-thread" aria-labelledby="m-th-title" hidden>
            <div class="seller-thread__head"><div><h3 class="h3" id="m-th-title"></h3><p class="sm" id="m-th-sub" style="margin:0"></p></div><button class="btn btn--sm btn--outline" type="button" id="m-sold">Mark item as sold</button></div>
            <div class="seller-bubbles" id="m-bubbles" aria-live="polite"></div>
            <div class="seller-quick" id="m-quick" aria-label="Quick replies"></div>
            <form id="m-form" novalidate><div class="field"><label class="field__label" for="m-reply">Your reply</label><textarea class="textarea" id="m-reply" rows="3" maxlength="400"></textarea><span class="field__error" role="alert" hidden>Please write a reply first.</span></div><button class="btn" type="submit">Send reply</button></form>
          </section>
        </div>
      </div>

      <div role="tabpanel" id="panel-3" aria-labelledby="tab-3" class="seller-panel" hidden>
        <div class="seller-bar"><h2 class="h2">Customise my shop</h2><a class="btn btn--outline" href="seller-shop.html" id="view-shop2">View public page</a></div>
        <div class="shopedit">
        <form class="shopedit__form" id="s-form" novalidate>
          <fieldset class="seller-card"><legend class="h3">Shop identity</legend>
            ${fld('s-shop','Shop name','maxlength="40" required','Please enter a shop name.')}
            ${fld('s-tag','Tagline','maxlength="70" placeholder="e.g. Tidy home finds, passed on locally"','','text','(short, shown under your name)')}
            <div class="field"><label class="field__label" for="s-about">About your shop</label><textarea class="textarea" id="s-about" rows="4" maxlength="400" placeholder="Tell buyers who you are and how you sell."></textarea></div>
          </fieldset>
          <fieldset class="seller-card"><legend class="h3">Look and feel</legend>
            <div class="field"><span class="field__label" id="sw-label">Shop colour</span><div class="swatches" id="s-swatches" role="radiogroup" aria-labelledby="sw-label"></div></div>
            <div class="field"><label class="field__label" for="s-custom">Or choose any colour <span class="field__hint">(we darken it if white text would be hard to read)</span></label><input class="input input--color" id="s-custom" type="color" value="#0f5a52"></div>
            <div class="form-grid-2"><div class="field"><label class="field__label" for="s-banner-style">Banner</label><select class="select" id="s-banner-style"><option value="color">Solid colour</option><option value="image">My own picture</option></select></div>
              <div class="field"><label class="field__label" for="s-card">Item card size</label><select class="select" id="s-card"><option value="small">Compact</option><option value="medium">Standard</option><option value="large">Large photos</option></select></div></div>
            <div class="field" id="s-banner-file-row" hidden><label class="field__label" for="s-banner-file">Banner picture <span class="field__hint">(wide pictures work best)</span></label><input class="input" id="s-banner-file" type="file" accept="image/*"></div>
            <div class="field"><label class="field__label" for="s-avatar-file">Shop picture or logo</label><input class="input" id="s-avatar-file" type="file" accept="image/*">
              <div class="seller-inline"><button class="btn-text" type="button" id="s-avatar-colors">Change letter colour</button><button class="btn-text" type="button" id="s-avatar-remove">Remove picture</button></div>
              <span class="field__error" id="s-img-err" role="alert" hidden></span></div>
          </fieldset>
          <fieldset class="seller-card"><legend class="h3">Collection and payment</legend>
            <div class="seller-checks">${chk('s-porch','Porch pick-up')}${chk('s-pub','Happy to meet in a public place')}${chk('s-del','Local delivery')}</div>
            ${fld('s-fee','Delivery fee in pounds','type="number" min="0" max="20" step="1" value="0"','Enter a fee from 0 to 20.','number','(0 for free)').replace('type="number" type="number"','type="number"')}
            <div class="seller-checks">${chk('s-cash','Cash on collection')}${chk('s-bank','Bank transfer on request')}${chk('s-swap','Open to swaps')}</div>
          </fieldset>
          <fieldset class="seller-card"><legend class="h3">Contact and defaults</legend>
            ${fld('s-area','Pick-up area','maxlength="40" required','Please add your pick-up area.')}
            <div class="form-grid-2">${fld('s-phone','Phone number','autocomplete="tel"','','tel','(optional)')}<div class="field"><span class="field__label">Phone on my shop page</span>${chk('s-showphone','Show my phone number publicly')}</div></div>
            ${fld('s-hours','When are you usually available?','maxlength="90"')}
            <div class="form-grid-2"><div class="field"><label class="field__label" for="s-defcond">Default condition for new listings</label><select class="select" id="s-defcond"><option>New</option><option>Like new</option><option>Good</option><option>Used</option></select></div>${fld('s-defarea','Default pick-up area for new listings','maxlength="40"')}</div>
          </fieldset>
          <p class="form-status" id="s-ok" role="status" hidden></p>
          <div class="btns"><button class="btn" type="submit">Save my shop</button></div>
        </form>
        <aside class="shopedit__side" aria-label="Live preview"><div class="shop-preview" id="s-preview"><p class="sm shop-preview__label">Live preview</p>
          <div class="shop-preview__card"><div class="shop-preview__banner" id="sp-banner"></div><div class="shop-preview__body"><div class="shop-avatar shop-avatar--sm" id="sp-avatar"></div><h3 class="shop-preview__name" id="sp-name"></h3><p class="shop-preview__tag" id="sp-tag"></p><p class="sm" id="sp-bits"></p><span class="shop-preview__btn">Message the seller</span></div></div></div></aside>
        </div>
      </div>

      <div role="tabpanel" id="panel-4" aria-labelledby="tab-4" class="seller-panel" hidden>
        <h2 class="h2">Settings</h2>
        <form class="seller-card" id="t-form" novalidate>
          <h3 class="h3">Replies</h3>
          <div class="field"><label class="field__label" for="t-quick">Quick replies <span class="field__hint">(one per line, up to 8)</span></label><textarea class="textarea" id="t-quick" rows="5"></textarea><span class="field__error" role="alert" hidden>Add at least one quick reply.</span></div>
          <div class="field">${chk('t-auto','Send an automatic reply to new buyers')}</div>
          <div class="field"><label class="field__label" for="t-auto-text">Automatic reply</label><textarea class="textarea" id="t-auto-text" rows="2" maxlength="200"></textarea></div>
          <h3 class="h3">Notifications</h3>
          <div class="seller-checks">${chk('t-n-msg','Email me about new messages')}${chk('t-n-offer','Email me about offers')}${chk('t-n-weekly','Send a weekly summary')}</div>
          <p class="sm" style="margin:0">Notifications go to: <span id="t-email"></span></p>
          <p class="form-status" id="t-ok" role="status" hidden>Settings saved.</p>
          <div class="btns"><button class="btn" type="submit">Save settings</button></div>
        </form>
        <form class="seller-card" id="pw-form" novalidate style="margin-top:24px">
          <h3 class="h3">Change password</h3>
          ${fld('pw-cur','Current password','autocomplete="current-password"','That is not your current password.','password')}
          <div class="form-grid-2">${fld('pw-new','New password','autocomplete="new-password"','Use at least 8 characters with a letter and a number.','password')}${fld('pw-new2','Confirm new password','autocomplete="new-password"','The passwords do not match.','password')}</div>
          <button class="btn-text" type="button" id="pw-show" aria-pressed="false">Show password</button>
          <p class="form-status" id="pw-status" role="status" hidden></p>
          <div class="btns"><button class="btn" type="submit">Change password</button></div>
        </form>
        <div class="seller-card" style="margin-top:24px"><h3 class="h3">Your data</h3><p class="sm" style="margin:0">Download everything in your shop, or delete your account and all its listings and messages.</p><div class="btns"><button class="btn btn--outline" type="button" id="t-export">Download my data</button><button class="btn btn--outline is-danger-btn" type="button" id="p-delete">Delete my account and data</button></div></div>
      </div>

      </div></div>
    </div></section>

    <dialog class="market-dialog" id="l-dialog" aria-labelledby="l-dialog-title">
      <form class="market-dialog__inner" id="l-form" method="dialog" novalidate>
        <div class="market-dialog__head"><h2 class="market-dialog__h" id="l-dialog-title">Add a listing</h2><button class="btn-text" type="button" data-close>Close</button></div>
        <input type="hidden" id="f-id">
        ${fld('f-title','What are you selling?','maxlength="60" required','Please say what the item is.')}
        <div class="form-grid-2">${fld('f-price','Price in pounds','min="0" max="999" step="1" value="0" required','Enter a price from 0 to 999.','number','(0 for free)')}
          <div class="field"><label class="field__label" for="f-cat">Category</label><select class="select" id="f-cat">${interests.map(c=>`<option>${c}</option>`).join('')}</select></div></div>
        <div class="form-grid-2"><div class="field"><label class="field__label" for="f-cond">Condition</label><select class="select" id="f-cond"><option>New</option><option>Like new</option><option selected>Good</option><option>Used</option></select></div>${fld('f-area','Pick-up area','maxlength="40" required','Please add a pick-up area.')}</div>
        <div class="form-grid-2">${fld('f-qty','How many are available?','min="1" max="99" step="1" value="1"','Enter a number from 1 to 99.','number')}
          <div class="field"><label class="field__label" for="f-status">Status</label><select class="select" id="f-status"><option value="live">Live on the marketplace</option><option value="hidden">Hidden (draft)</option><option value="sold">Sold</option></select></div></div>
        <div class="field"><label class="field__label" for="f-desc">Description</label><textarea class="textarea" id="f-desc" rows="3" maxlength="300"></textarea></div>
        <div class="seller-checks">${chk('f-offers','Accept offers (buyers can offer less)')}${chk('f-pin','Feature at the top of my shop')}</div>
        <div class="field"><label class="field__label" for="f-photo">Photos <span class="field__hint">(up to 4, JPG or PNG)</span></label><input class="input" id="f-photo" type="file" accept="image/*" multiple><p class="sm" id="f-photo-count" style="margin:0">0 of 4 photos</p><span class="field__error" id="f-photo-err" role="alert" hidden></span>
          <div class="seller-thumbs" id="f-thumbs"></div></div>
        <div class="btns"><button class="btn" type="submit">Save listing</button><button class="btn btn--outline" type="button" data-close>Cancel</button></div>
      </form>
    </dialog>
    <div class="seller-toast" id="toast" hidden><span id="toast-text"></span><button class="btn-text" type="button" id="toast-undo" hidden>Undo</button><button class="btn-text" type="button" id="toast-close" aria-label="Dismiss message">Dismiss</button></div>
  </main>`;

  const sellerShop = `
  <main id="main"><div class="shop" id="shop-root"><p class="container sm" style="padding:40px 0">Loading shop…</p></div></main>`;

  return { sellerRegister, sellerLogin, sellerDash, sellerShop };
};
